import { describe, expect, it } from "vitest";
import { initialTaskState } from "./initialState";
import type { TaskState } from "./model";
import { selectActiveTask } from "./selectors";
import { taskActions } from "./taskActions";
import { taskReducer } from "./taskReducer";

const start = (state: TaskState, id: string, at = 1_000) =>
  taskReducer(state, taskActions.start(`tarefa ${id}`, at, id));

describe("taskReducer", () => {
  it("inicia uma tarefa derivando tipo e duração do ciclo e das configurações", () => {
    const state = start(initialTaskState, "a");

    expect(state.currentCycle).toBe(1);
    expect(state.activeTaskId).toBe("a");
    expect(selectActiveTask(state)).toMatchObject({
      id: "a",
      type: "workTime",
      durationMinutes: initialTaskState.settings.workTime,
      startDate: 1_000,
      completeDate: null,
      interruptDate: null,
    });
  });

  it("ignora um segundo início enquanto há tarefa ativa", () => {
    const state = start(initialTaskState, "a");
    expect(start(state, "b")).toBe(state);
  });

  it("interrompe a tarefa ativa com o instante recebido", () => {
    const state = taskReducer(start(initialTaskState, "a"), taskActions.interrupt(5_000));

    expect(state.activeTaskId).toBeNull();
    expect(state.tasks[0]).toMatchObject({ interruptDate: 5_000, completeDate: null });
  });

  it("conclui a tarefa ativa e é idempotente", () => {
    const completed = taskReducer(start(initialTaskState, "a"), taskActions.complete(9_000));

    expect(completed.tasks[0]?.completeDate).toBe(9_000);
    expect(taskReducer(completed, taskActions.complete(10_000))).toBe(completed);
  });

  it("usa a duração do próximo tipo de ciclo", () => {
    let state = start(initialTaskState, "a");
    state = taskReducer(state, taskActions.complete(2_000));
    state = start(state, "b", 3_000);

    expect(selectActiveTask(state)).toMatchObject({
      type: "shortBreakTime",
      durationMinutes: initialTaskState.settings.shortBreakTime,
    });
  });

  it("limpar o histórico preserva as configurações", () => {
    const settings = { workTime: 50, shortBreakTime: 10, longBreakTime: 30 };
    let state = taskReducer(initialTaskState, taskActions.updateSettings(settings));
    state = start(state, "a");
    state = taskReducer(state, taskActions.clearHistory());

    expect(state).toEqual({ ...initialTaskState, settings });
  });
});
