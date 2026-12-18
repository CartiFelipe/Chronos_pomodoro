export type Theme = "dark" | "light";

/** Mesma chave lida pelo script inline do index.html. */
export const THEME_STORAGE_KEY = "chronos:theme";

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function readStoredTheme(storage: Pick<Storage, "getItem">): Theme {
  try {
    const value = storage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : "dark";
  } catch {
    return "dark";
  }
}

export function toggleTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}
