import { getCycleType, getNextCycle } from "./cycles";
import type { Task, TaskState, TaskStatus, TaskType } from "./model";

const MS_PER_MINUTE = 60_000;

export function selectActiveTask(state: TaskState): Task | null {
  if (state.activeTaskId === null) return null;
  return state.tasks.find((task) => task.id === state.activeTaskId) ?? null;
}

export function selectNextCycleType(state: TaskState): TaskType {
  return getCycleType(getNextCycle(state.currentCycle));
}

export function selectLastTaskName(state: TaskState): string {
  return state.tasks.at(-1)?.name ?? "";
}

/** Instante absoluto em que a tarefa termina: base de todo o cálculo do timer. */
export function getTaskEndDate(task: Task): number {
  return task.startDate + task.durationMinutes * MS_PER_MINUTE;
}

export function getTaskStatus(task: Task, activeTaskId: string | null): TaskStatus {
  if (task.completeDate !== null) return "completed";
  if (task.interruptDate !== null) return "interrupted";
  if (task.id === activeTaskId) return "inProgress";
  return "abandoned";
}
