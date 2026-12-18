import { useTaskState } from "@/features/tasks/hooks";
import type { Settings, TaskType } from "@/features/tasks/model";
import { selectActiveTask, selectNextCycleType } from "@/features/tasks/selectors";

const runningTip: Record<TaskType, (settings: Settings) => string> = {
  workTime: (s) => `Foque por ${s.workTime} min`,
  shortBreakTime: (s) => `Descanse por ${s.shortBreakTime} min`,
  longBreakTime: (s) => `Descanso longo de ${s.longBreakTime} min`,
};

const nextTip: Record<TaskType, (settings: Settings) => string> = {
  workTime: (s) => `Próximo ciclo: ${s.workTime} min de foco`,
  shortBreakTime: (s) => `Próximo ciclo: ${s.shortBreakTime} min de descanso`,
  longBreakTime: (s) => `Próximo ciclo: descanso longo de ${s.longBreakTime} min`,
};

export function Tips() {
  const state = useTaskState();
  const activeTask = selectActiveTask(state);
  const tip = activeTask ? runningTip[activeTask.type] : nextTip[selectNextCycleType(state)];

  return <p>{tip(state.settings)}</p>;
}
