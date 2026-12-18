import { describe, expect, it } from "vitest";
import { getCycleType, getNextCycle } from "./cycles";

describe("ciclos", () => {
  it("avança de 1 a 8 e recomeça", () => {
    const sequence = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(getNextCycle);
    expect(sequence).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 1]);
  });

  it("alterna foco e descanso curto, com descanso longo no 8º ciclo", () => {
    const types = [1, 2, 3, 4, 5, 6, 7, 8].map(getCycleType);
    expect(types).toEqual([
      "workTime",
      "shortBreakTime",
      "workTime",
      "shortBreakTime",
      "workTime",
      "shortBreakTime",
      "workTime",
      "longBreakTime",
    ]);
  });
});
