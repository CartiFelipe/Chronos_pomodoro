import type { Settings } from "./model";

/**
 * Ações como união discriminada de literais (sem enum: o projeto usa
 * `erasableSyntaxOnly`). Instantes e ids chegam no payload para que o
 * reducer seja puro: nada de Date.now() ou crypto dentro dele.
 */
export type TaskAction =
  | { type: "task/started"; payload: { id: string; name: string; startDate: number } }
  | { type: "task/interrupted"; payload: { at: number } }
  | { type: "task/completed"; payload: { at: number } }
  | { type: "history/cleared" }
  | { type: "settings/updated"; payload: Settings };

export const taskActions = {
  start: (name: string, now = Date.now(), id: string = crypto.randomUUID()): TaskAction => ({
    type: "task/started",
    payload: { id, name, startDate: now },
  }),
  interrupt: (at = Date.now()): TaskAction => ({ type: "task/interrupted", payload: { at } }),
  complete: (at = Date.now()): TaskAction => ({ type: "task/completed", payload: { at } }),
  clearHistory: (): TaskAction => ({ type: "history/cleared" }),
  updateSettings: (settings: Settings): TaskAction => ({ type: "settings/updated", payload: settings }),
};
