import { describe, expect, it } from "vitest";
import { validateSettings } from "./settingsValidation";

describe("validateSettings", () => {
  it("aceita inteiros dentro dos limites e converte para número", () => {
    expect(validateSettings({ workTime: "25", shortBreakTime: " 5 ", longBreakTime: "15" })).toEqual({
      ok: true,
      settings: { workTime: 25, shortBreakTime: 5, longBreakTime: 15 },
    });
  });

  it.each([
    ["vazio", ""],
    ["zero", "0"],
    ["decimal", "1.5"],
    ["texto", "abc"],
    ["acima do limite", "100"],
  ])("rejeita valor %s", (_, value) => {
    const result = validateSettings({ workTime: value, shortBreakTime: "5", longBreakTime: "15" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toEqual(["Foco: digite um número inteiro entre 1 e 99"]);
  });

  it("lista um erro por campo inválido", () => {
    const result = validateSettings({ workTime: "0", shortBreakTime: "31", longBreakTime: "61" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toHaveLength(3);
  });
});
