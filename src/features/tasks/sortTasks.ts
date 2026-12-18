import type { Task } from "./model";

export type SortField = "name" | "durationMinutes" | "startDate";
export type SortDirection = "asc" | "desc";
export type SortOptions = { field: SortField; direction: SortDirection };

const collator = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });

function compare(a: Task, b: Task, field: SortField): number {
  if (field === "name") return collator.compare(a.name, b.name);
  return a[field] - b[field];
}

/** Retorna uma nova lista ordenada; empates mantêm a ordem cronológica. */
export function sortTasks(tasks: readonly Task[], { field, direction }: SortOptions): Task[] {
  const factor = direction === "asc" ? 1 : -1;
  return [...tasks].sort((a, b) => compare(a, b, field) * factor || a.startDate - b.startDate);
}

export function toggleSort(current: SortOptions, field: SortField): SortOptions {
  if (current.field !== field) return { field, direction: field === "startDate" ? "desc" : "asc" };
  return { field, direction: current.direction === "asc" ? "desc" : "asc" };
}
