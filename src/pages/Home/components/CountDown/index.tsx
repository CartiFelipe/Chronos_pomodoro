import { useTaskState } from "@/features/tasks/hooks";
import { selectActiveTask, selectNextCycleType } from "@/features/tasks/selectors";
import { useSecondsRemaining } from "@/features/timer/countdownStore";
import { formatClock } from "@/lib/format";
import styles from "./styles.module.css";

export function CountDown() {
  const state = useTaskState();
  const secondsRemaining = useSecondsRemaining();
  const isRunning = selectActiveTask(state) !== null;

  // Sem tarefa ativa, mostra a duração do próximo ciclo em vez de "00:00".
  const idleSeconds = state.settings[selectNextCycleType(state)] * 60;
  const seconds = isRunning ? (secondsRemaining ?? 0) : idleSeconds;

  return (
    <div className={styles.container} role="timer" aria-label="Tempo restante">
      {formatClock(seconds)}
    </div>
  );
}
