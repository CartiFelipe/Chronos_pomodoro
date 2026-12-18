import { describe, expect, it } from "vitest";
import type { Task } from "./model";
import { sortTasks, toggleSort } from "./sortTasks";

const task = (id: string, name: string, durationMinutes: number, startDate: number): Task => ({
  id,
  name,
  durationMinutes,
  startDate,
  type: "workTime",
  completeDate: null,
  interruptDate: null,
});

const tasks = [task("1", "banana", 25, 300), task("2", "Abacate", 5, 100), task("3", "ábaco", 15, 200)];
const ids = (list: Task[]) => list.map((t) => t.id);

describe("sortTasks", () => {
  it("ordena por nome sem diferenciar maiúsculas e acentos", () => {
    expect(ids(sortTasks(tasks, { field: "name", direction: "asc" }))).toEqual(["2", "3", "1"]);
  });

  it("ordena por duração e por data nos dois sentidos", () => {
    expect(ids(sortTasks(tasks, { field: "durationMinutes", direction: "asc" }))).toEqual(["2", "3", "1"]);
    expect(ids(sortTasks(tasks, { field: "startDate", direction: "desc" }))).toEqual(["1", "3", "2"]);
  });

  it("não altera a lista original", () => {
    const copy = [...tasks];
    sortTasks(tasks, { field: "name", direction: "desc" });
    expect(tasks).toEqual(copy);
  });
});

describe("toggleSort", () => {
  it("inverte o sentido na mesma coluna e reinicia ao trocar de coluna", () => {
    expect(toggleSort({ field: "name", direction: "asc" }, "name")).toEqual({ field: "name", direction: "desc" });
    expect(toggleSort({ field: "name", direction: "desc" }, "durationMinutes")).toEqual({
      field: "durationMinutes",
      direction: "asc",
    });
  });
});
