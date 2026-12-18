import type { Settings, TaskType } from "./model";

type Limit = { label: string; min: number; max: number };

/** Fonte única dos limites: usada na validação e nos atributos min/max dos inputs. */
export const SETTINGS_LIMITS: Record<TaskType, Limit> = {
  workTime: { label: "Foco", min: 1, max: 99 },
  shortBreakTime: { label: "Descanso curto", min: 1, max: 30 },
  longBreakTime: { label: "Descanso longo", min: 1, max: 60 },
};

const FIELDS = Object.keys(SETTINGS_LIMITS) as TaskType[];

export type SettingsValidation = { ok: true; settings: Settings } | { ok: false; errors: string[] };

/** Valida valores vindos de um formulário (strings) e devolve configurações tipadas. */
export function validateSettings(raw: Record<TaskType, unknown>): SettingsValidation {
  const errors: string[] = [];
  const settings = {} as Settings;

  for (const field of FIELDS) {
    const { label, min, max } = SETTINGS_LIMITS[field];
    const text = String(raw[field] ?? "").trim();
    const value = Number(text);

    if (text === "" || !Number.isInteger(value) || value < min || value > max) {
      errors.push(`${label}: digite um número inteiro entre ${min} e ${max}`);
      continue;
    }
    settings[field] = value;
  }

  return errors.length > 0 ? { ok: false, errors } : { ok: true, settings };
}
