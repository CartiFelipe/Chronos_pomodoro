import { useEffect, useReducer, type ReactNode } from "react";
import { TaskDispatchContext, TaskStateContext } from "./context";
import { loadTaskState, saveTaskState } from "./storage";
import { taskReducer } from "./taskReducer";

type TaskProviderProps = {
  children: ReactNode;
};

export function TaskProvider({ children }: TaskProviderProps) {
  const [state, dispatch] = useReducer(taskReducer, undefined, () => loadTaskState(localStorage, Date.now()));

  // Persistir é sincronizar com um sistema externo. Como a contagem regressiva não
  // está no estado, isso só roda quando algo de fato muda (início, fim, settings...).
  useEffect(() => {
    saveTaskState(localStorage, state);
  }, [state]);

  return (
    <TaskDispatchContext value={dispatch}>
      <TaskStateContext value={state}>{children}</TaskStateContext>
    </TaskDispatchContext>
  );
}
