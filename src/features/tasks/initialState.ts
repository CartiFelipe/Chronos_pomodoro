import type { Settings, TaskState } from "./model";

export const DEFAULT_SETTINGS: Settings = {
  workTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
};

export const initialTaskState: TaskState = {
  tasks: [],
  activeTaskId: null,
  currentCycle: 0,
  settings: DEFAULT_SETTINGS,
};
