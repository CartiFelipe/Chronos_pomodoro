import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
import { useTaskDispatch, useTaskState } from "@/features/tasks/hooks";
import { selectActiveTask, selectLastTaskName } from "@/features/tasks/selectors";
import { taskActions } from "@/features/tasks/taskActions";
import { messages } from "@/lib/messages";
import { Cycles } from "../Cycles";
import { Tips } from "../Tips";
import styles from "./styles.module.css";

export function TaskForm() {
  const state = useTaskState();
  const dispatch = useTaskDispatch();
  const isRunning = selectActiveTask(state) !== null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    messages.dismiss();

    // Campo não controlado lido via FormData: nenhum re-render por tecla digitada.
    const taskName = String(new FormData(event.currentTarget).get("taskName") ?? "").trim();
    if (!taskName) {
      messages.warning("Digite o nome da tarefa");
      return;
    }

    dispatch(taskActions.start(taskName));
    messages.success("Tarefa iniciada");
  }

  function handleInterrupt() {
    messages.dismiss();
    dispatch(taskActions.interrupt());
    messages.error("Tarefa interrompida");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <TextField
          id="taskName"
          name="taskName"
          label="Tarefa"
          placeholder="Em que você vai focar?"
          autoComplete="off"
          maxLength={80}
          disabled={isRunning}
          defaultValue={selectLastTaskName(state)}
        />
      </div>

      <div className={styles.formRow}>
        <Tips />
      </div>

      <div className={styles.formRow}>
        <Cycles />
      </div>

      <div className={styles.formRow}>
        {isRunning ? (
          <Button
            key="interrupt"
            color="red"
            icon={<StopCircleIcon aria-hidden />}
            aria-label="Interromper tarefa atual"
            onClick={handleInterrupt}
          />
        ) : (
          <Button key="start" type="submit" icon={<PlayCircleIcon aria-hidden />} aria-label="Iniciar nova tarefa" />
        )}
      </div>
    </form>
  );
}
