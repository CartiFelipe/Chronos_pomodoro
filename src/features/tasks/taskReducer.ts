import { getCycleType, getNextCycle } from "./cycles";
import { initialTaskState } from "./initialState";
import type { Task, TaskState } from "./model";
import type { TaskAction } from "./taskActions";

function finishActiveTask(state: TaskState, field: "completeDate" | "interruptDate", at: number): TaskState {
  if (state.activeTaskId === null) return state;

  return {
    ...state,
    activeTaskId: null,
    tasks: state.tasks.map((task) => (task.id === state.activeTaskId ? { ...task, [field]: at } : task)),
  };
}

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "task/started": {
      // Invariante: no máximo uma tarefa ativa.
      if (state.activeTaskId !== null) return state;

      // Tipo e duração são derivados do próprio estado: o componente só informa o nome.
      const cycle = getNextCycle(state.currentCycle);
      const type = getCycleType(cycle);
      const task: Task = {
        id: action.payload.id,
        name: action.payload.name,
        type,
        durationMinutes: state.settings[type],
        startDate: action.payload.startDate,
        completeDate: null,
        interruptDate: null,
      };

      return { ...state, tasks: [...state.tasks, task], activeTaskId: task.id, currentCycle: cycle };
    }

    case "task/interrupted":
      return finishActiveTask(state, "interruptDate", action.payload.at);

    case "task/completed":
      // Idempotente: um "done" repetido do worker não altera nada.
      return finishActiveTask(state, "completeDate", action.payload.at);

    case "history/cleared":
      // Limpar o histórico não deve apagar as preferências do usuário.
      return { ...initialTaskState, settings: state.settings };

    case "settings/updated":
      return { ...state, settings: { ...action.payload } };
  }
}
