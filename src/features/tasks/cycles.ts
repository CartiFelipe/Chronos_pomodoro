import type { TaskType } from "./model";

/** Um ciclo completo: 4 focos, 3 descansos curtos e 1 descanso longo. */
export const CYCLES_PER_ROUND = 8;

export function getNextCycle(currentCycle: number): number {
  return currentCycle < 1 || currentCycle >= CYCLES_PER_ROUND ? 1 : currentCycle + 1;
}

export function getCycleType(cycle: number): TaskType {
  if (cycle % CYCLES_PER_ROUND === 0) return "longBreakTime";
  if (cycle % 2 === 0) return "shortBreakTime";
  return "workTime";
}
