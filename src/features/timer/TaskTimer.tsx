import { useEffect, useRef } from "react";
import { useTaskDispatch, useTaskState } from "@/features/tasks/hooks";
import { getTaskEndDate, selectActiveTask } from "@/features/tasks/selectors";
import { taskActions } from "@/features/tasks/taskActions";
import { formatClock } from "@/lib/format";
import { playBeep } from "./beep";
import { countdownStore } from "./countdownStore";
import type { TimerCommand, TimerEvent } from "./protocol";

const APP_TITLE = "Chronos Pomodoro";

/**
 * Liga o estado das tarefas ao Web Worker. Não renderiza nada; fica fora da
 * árvore de rotas para que o timer funcione em qualquer página.
 */
export function TaskTimer() {
  const state = useTaskState();
  const dispatch = useTaskDispatch();
  const activeTask = selectActiveTask(state);
  const endDate = activeTask ? getTaskEndDate(activeTask) : null;

  const workerRef = useRef<Worker | null>(null);
  /** Contagem que a thread principal espera; eventos de outra contagem são ignorados. */
  const expectedEndDateRef = useRef<number | null>(null);

  // 1. Ciclo de vida do worker: um por montagem, criado e encerrado pelo próprio efeito.
  useEffect(() => {
    const worker = new Worker(new URL("./timer.worker.ts", import.meta.url), { type: "module" });

    worker.onmessage = ({ data: event }: MessageEvent<TimerEvent>) => {
      if (event.endDate !== expectedEndDateRef.current) return;

      if (event.type === "tick") {
        countdownStore.set(event.secondsRemaining);
        return;
      }

      expectedEndDateRef.current = null;
      countdownStore.set(null);
      dispatch(taskActions.complete());
      playBeep();
    };

    workerRef.current = worker;
    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, [dispatch]);

  // 2. Sincroniza a tarefa ativa com o worker. Declarado depois do efeito 1, roda depois dele.
  useEffect(() => {
    expectedEndDateRef.current = endDate;
    const command: TimerCommand = endDate === null ? { type: "stop" } : { type: "start", endDate };
    workerRef.current?.postMessage(command);
    if (endDate === null) countdownStore.set(null);
  }, [endDate]);

  // 3. Título da aba acompanha a contagem e é restaurado quando ela termina.
  useEffect(() => {
    const updateTitle = () => {
      const seconds = countdownStore.get();
      document.title = seconds === null ? APP_TITLE : `${formatClock(seconds)} - ${APP_TITLE}`;
    };
    updateTitle();
    return countdownStore.subscribe(updateTitle);
  }, []);

  return null;
}
