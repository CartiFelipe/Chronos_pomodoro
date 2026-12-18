import { SaveIcon } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { TextField } from "@/components/TextField";
import { useTaskDispatch, useTaskState } from "@/features/tasks/hooks";
import type { TaskType } from "@/features/tasks/model";
import { SETTINGS_LIMITS, validateSettings } from "@/features/tasks/settingsValidation";
import { taskActions } from "@/features/tasks/taskActions";
import { messages } from "@/lib/messages";
import styles from "./styles.module.css";

const fields = Object.entries(SETTINGS_LIMITS) as [TaskType, (typeof SETTINGS_LIMITS)[TaskType]][];

export function Settings() {
  const { settings, activeTaskId } = useTaskState();
  const dispatch = useTaskDispatch();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    messages.dismiss();

    const data = new FormData(event.currentTarget);
    const result = validateSettings({
      workTime: data.get("workTime"),
      shortBreakTime: data.get("shortBreakTime"),
      longBreakTime: data.get("longBreakTime"),
    });

    if (!result.ok) {
      result.errors.forEach((error) => messages.error(error));
      return;
    }

    dispatch(taskActions.updateSettings(result.settings));
    messages.success("Configurações salvas");
  }

  return (
    <>
      <Container>
        <Heading>Configurações</Heading>
      </Container>

      <Container>
        <p className={styles.description}>Defina, em minutos, a duração de cada tipo de ciclo.</p>
        {activeTaskId !== null && (
          <p className={styles.description}>
            A tarefa em andamento mantém a duração atual; a mudança vale a partir do próximo ciclo.
          </p>
        )}
      </Container>

      <Container>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {fields.map(([field, { label, min, max }]) => (
            <div key={field} className={styles.formRow}>
              <TextField
                id={field}
                name={field}
                label={`${label} (${min} a ${max} min)`}
                type="number"
                inputMode="numeric"
                min={min}
                max={max}
                step={1}
                required
                defaultValue={settings[field]}
              />
            </div>
          ))}

          <div className={styles.formRow}>
            <Button type="submit" icon={<SaveIcon aria-hidden />} aria-label="Salvar configurações" />
          </div>
        </form>
      </Container>
    </>
  );
}
