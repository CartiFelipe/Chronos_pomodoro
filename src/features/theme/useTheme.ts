import { useCallback, useEffect, useState } from "react";
import { readStoredTheme, THEME_STORAGE_KEY, toggleTheme, type Theme } from "./theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => readStoredTheme(localStorage));

  // Sincroniza o React com sistemas externos (DOM e localStorage): uso legítimo de efeito.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Armazenamento indisponível (modo privado, cota): o tema só não persiste.
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme(toggleTheme), []);

  return { theme, toggle };
}
