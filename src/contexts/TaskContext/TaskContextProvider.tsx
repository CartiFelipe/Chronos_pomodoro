import { useReducer } from "react";
import { TaskContext } from "./TaskContext.tsx";
import { initialTaskState } from "./initialTaskState.ts";
import { taskReducer } from "./taskReducer.ts";

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  return <TaskContext.Provider value={{ state, dispatch }}>{children}</TaskContext.Provider>;
}
