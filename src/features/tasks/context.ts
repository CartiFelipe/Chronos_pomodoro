import { createContext, type Dispatch } from "react";
import type { TaskState } from "./model";
import type { TaskAction } from "./taskActions";

/**
 * Estado e dispatch em contextos separados: componentes que só disparam ações
 * (useTaskDispatch) não re-renderizam quando o estado muda.
 * O valor padrão `null` permite detectar uso fora do provider.
 */
export const TaskStateContext = createContext<TaskState | null>(null);
export const TaskDispatchContext = createContext<Dispatch<TaskAction> | null>(null);
