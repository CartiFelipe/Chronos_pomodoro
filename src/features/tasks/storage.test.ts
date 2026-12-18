import { describe, expect, it } from "vitest";
import { initialTaskState } from "./initialState";
import type { TaskState } from "./model";
import { LEGACY_STORAGE_KEY, loadTaskState, reconcileActiveTask, saveTaskState, STORAGE_KEY } from "./storage";

function memoryStorage(entries: Record<string, string> = {}) {
  const map = new Map(Object.entries(entries));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => void map.set(key, value),
  };
}

const MINUTE = 60_000;
const runningState: TaskState = {
  ...initialTaskState,
  currentCycle: 1,
  activeTaskId: "a",
  tasks: [
    {
      id: "a",
      name: "Estudar",
      type: "workTime",
      durationMinutes: 25,
      startDate: 0,
      completeDate: null,
      interruptDate: null,
    },
  ],
};

describe("persistência", () => {
  it("salva e carrega o mesmo estado", () => {
    const storage = memoryStorage();
    saveTaskState(storage, runningState);
    expect(loadTaskState(storage, 1 * MINUTE)).toEqual(runningState);
  });

  it("volta ao estado inicial com JSON corrompido ou formato inválido", () => {
    expect(loadTaskState(memoryStorage({ [STORAGE_KEY]: "{oops" }), 0)).toBe(initialTaskState);
    expect(loadTaskState(memoryStorage({ [STORAGE_KEY]: '{"version":1,"state":{"tasks":"x"}}' }), 0)).toBe(
      initialTaskState
    );
  });

  it("migra o formato da versão anterior do app", () => {
    const legacy = {
      tasks: [
        {
          id: "1",
          name: "Antiga",
          duration: 1,
          startDate: 0,
          completeDate: 60_000,
          interruptDate: null,
          type: "workTime",
        },
      ],
      secondsRemaining: 0,
      formattedSecondsRemaining: "00:00",
      activeTask: null,
      currentCycle: 1,
      config: { workTime: 1, shortBreakTime: 2, longBreakTime: 3 },
    };
    const state = loadTaskState(memoryStorage({ [LEGACY_STORAGE_KEY]: JSON.stringify(legacy) }), 0);

    expect(state.settings).toEqual({ workTime: 1, shortBreakTime: 2, longBreakTime: 3 });
    expect(state.tasks[0]).toMatchObject({ id: "1", durationMinutes: 1, completeDate: 60_000 });
    expect(state.tasks[0]).not.toHaveProperty("duration");
  });
});

describe("reconcileActiveTask", () => {
  it("mantém a tarefa ativa que ainda não terminou", () => {
    expect(reconcileActiveTask(runningState, 10 * MINUTE)).toBe(runningState);
  });

  it("conclui no instante exato do fim a tarefa que terminou com a aba fechada", () => {
    const state = reconcileActiveTask(runningState, 30 * MINUTE);

    expect(state.activeTaskId).toBeNull();
    expect(state.tasks[0]?.completeDate).toBe(25 * MINUTE);
  });

  it("descarta um activeTaskId que não aponta para nenhuma tarefa", () => {
    expect(reconcileActiveTask({ ...runningState, activeTaskId: "x" }, 0).activeTaskId).toBeNull();
  });
});
