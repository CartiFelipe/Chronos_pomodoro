import { TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { useTaskDispatch, useTaskState } from "@/features/tasks/hooks";
import type { TaskStatus, TaskType } from "@/features/tasks/model";
import { getTaskStatus } from "@/features/tasks/selectors";
import { sortTasks, toggleSort, type SortField, type SortOptions } from "@/features/tasks/sortTasks";
import { taskActions } from "@/features/tasks/taskActions";
import { formatDateTime } from "@/lib/format";
import { messages } from "@/lib/messages";
import styles from "./styles.module.css";

const statusLabel: Record<TaskStatus, string> = {
  completed: "Completa",
  interrupted: "Interrompida",
  inProgress: "Em progresso",
  abandoned: "Abandonada",
};

const typeLabel: Record<TaskType, string> = {
  workTime: "Foco",
  shortBreakTime: "Descanso curto",
  longBreakTime: "Descanso longo",
};

const columns: { field: SortField; label: string }[] = [
  { field: "name", label: "Tarefa" },
  { field: "durationMinutes", label: "Duração" },
  { field: "startDate", label: "Data" },
];

export function History() {
  const { tasks, activeTaskId } = useTaskState();
  const dispatch = useTaskDispatch();
  const [sort, setSort] = useState<SortOptions>({ field: "startDate", direction: "desc" });

  // Derivado durante o render: nada de estado duplicado para a lista ordenada.
  const sortedTasks = sortTasks(tasks, sort);

  // O diálogo de confirmação não deve sobreviver à saída da página.
  useEffect(() => () => void messages.dismiss(), []);

  function handleClearHistory() {
    messages.dismiss();
    // A ação acontece direto no callback (um event handler), sem estado intermediário nem efeito.
    messages.confirm("Apagar todo o histórico? Suas configurações serão mantidas.", (confirmed) => {
      if (!confirmed) return;
      dispatch(taskActions.clearHistory());
      messages.success("Histórico apagado");
    });
  }

  if (tasks.length === 0) {
    return (
      <Container>
        <Heading>Histórico</Heading>
        <p className={styles.empty}>Ainda não existem tarefas criadas.</p>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <div className={styles.header}>
          <Heading>Histórico</Heading>
          <Button
            color="red"
            icon={<TrashIcon aria-hidden />}
            aria-label="Apagar todo o histórico"
            onClick={handleClearHistory}
          />
        </div>
      </Container>

      <Container>
        <div className={styles.responsiveTable}>
          <table>
            <thead>
              <tr>
                {columns.map(({ field, label }) => {
                  const isSorted = sort.field === field;
                  return (
                    <th
                      key={field}
                      aria-sort={isSorted ? (sort.direction === "asc" ? "ascending" : "descending") : "none"}
                    >
                      <button
                        type="button"
                        className={styles.sortButton}
                        onClick={() => setSort((current) => toggleSort(current, field))}
                      >
                        {label} <span aria-hidden>{isSorted ? (sort.direction === "asc" ? "▲" : "▼") : "↕"}</span>
                      </button>
                    </th>
                  );
                })}
                <th>Status</th>
                <th>Tipo</th>
              </tr>
            </thead>

            <tbody>
              {sortedTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.name}</td>
                  <td>{task.durationMinutes} min</td>
                  <td>
                    <time dateTime={new Date(task.startDate).toISOString()}>{formatDateTime(task.startDate)}</time>
                  </td>
                  <td>{statusLabel[getTaskStatus(task, activeTaskId)]}</td>
                  <td>{typeLabel[task.type]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </>
  );
}
