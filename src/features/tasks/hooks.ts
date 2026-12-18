import { useContext } from "react";
import { TaskDispatchContext, TaskStateContext } from "./context";

export function useTaskState() {
  const state = useContext(TaskStateContext);
  if (state === null) throw new Error("useTaskState precisa estar dentro de <TaskProvider>");
  return state;
}

export function useTaskDispatch() {
  const dispatch = useContext(TaskDispatchContext);
  if (dispatch === null) throw new Error("useTaskDispatch precisa estar dentro de <TaskProvider>");
  return dispatch;
}
