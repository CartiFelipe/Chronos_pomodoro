import { initialTaskState } from "./initialState";
import type { Settings, Task, TaskState, TaskType } from "./model";
import { getTaskEndDate, selectActiveTask } from "./selectors";

export const STORAGE_KEY = "chronos:state";
/** Chave usada pela primeira versão do app, migrada na primeira leitura. */
export const LEGACY_STORAGE_KEY = "state";
const STORAGE_VERSION = 1;

type PersistedState = { version: typeof STORAGE_VERSION; state: TaskState };

const TASK_TYPES: readonly TaskType[] = ["workTime", "shortBreakTime", "longBreakTime"];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isNumberOrNull = (value: unknown) => value === null || typeof value === "number";
const isPositiveNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

function isSettings(value: unknown): value is Settings {
  return isRecord(value) && TASK_TYPES.every((type) => isPositiveNumber(value[type]));
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    TASK_TYPES.includes(value.type as TaskType) &&
    isPositiveNumber(value.durationMinutes) &&
    typeof value.startDate === "number" &&
    isNumberOrNull(value.completeDate) &&
    isNumberOrNull(value.interruptDate)
  );
}

export function isTaskState(value: unknown): value is TaskState {
  return (
    isRecord(value) &&
    Array.isArray(value.tasks) &&
    value.tasks.every(isTask) &&
    (value.activeTaskId === null || typeof value.activeTaskId === "string") &&
    typeof value.currentCycle === "number" &&
    isSettings(value.settings)
  );
}

/** Converte o formato da versão anterior (`config`, `duration`, `activeTask` como objeto). */
export function migrateLegacyState(value: unknown): TaskState | null {
  if (!isRecord(value) || !Array.isArray(value.tasks)) return null;

  const tasks = value.tasks.map((task: unknown) => {
    if (!isRecord(task)) return task;
    const { duration, ...rest } = task;
    return { ...rest, durationMinutes: duration };
  });
  const activeTask = isRecord(value.activeTask) ? value.activeTask : null;
  const candidate = {
    tasks,
    activeTaskId: typeof activeTask?.id === "string" ? activeTask.id : null,
    currentCycle: value.currentCycle,
    settings: value.config,
  };

  return isTaskState(candidate) ? candidate : null;
}

/**
 * Ao abrir o app, a tarefa ativa pode ter terminado enquanto a aba estava fechada.
 * Como o fim é um instante absoluto, ela é concluída na hora em que terminou;
 * se ainda não terminou, o timer simplesmente retoma.
 */
export function reconcileActiveTask(state: TaskState, now: number): TaskState {
  if (state.activeTaskId === null) return state;

  const activeTask = selectActiveTask(state);
  if (!activeTask || activeTask.completeDate !== null || activeTask.interruptDate !== null) {
    return { ...state, activeTaskId: null };
  }

  const endDate = getTaskEndDate(activeTask);
  if (endDate > now) return state;

  return {
    ...state,
    activeTaskId: null,
    tasks: state.tasks.map((task) => (task.id === activeTask.id ? { ...task, completeDate: endDate } : task)),
  };
}

function readJson(storage: Pick<Storage, "getItem">, key: string): unknown {
  try {
    const raw = storage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    // JSON corrompido ou storage inacessível: tratamos como ausente.
    return null;
  }
}

export function loadTaskState(storage: Pick<Storage, "getItem">, now: number): TaskState {
  const persisted = readJson(storage, STORAGE_KEY);
  if (isRecord(persisted) && persisted.version === STORAGE_VERSION && isTaskState(persisted.state)) {
    return reconcileActiveTask(persisted.state, now);
  }

  const legacy = migrateLegacyState(readJson(storage, LEGACY_STORAGE_KEY));
  if (legacy) return reconcileActiveTask(legacy, now);

  return initialTaskState;
}

export function saveTaskState(storage: Pick<Storage, "setItem">, state: TaskState): void {
  const persisted: PersistedState = { version: STORAGE_VERSION, state };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Cota excedida ou storage bloqueado: o app continua funcionando em memória.
  }
}
