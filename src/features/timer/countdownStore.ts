import { useSyncExternalStore } from "react";

type Listener = () => void;

/**
 * Store externa mínima para os segundos restantes (null = nenhuma tarefa ativa).
 * Fica fora do reducer porque muda a cada segundo: só quem lê este valor
 * (o relógio e o título da aba) re-renderiza, não a árvore inteira.
 */
export function createCountdownStore() {
  let secondsRemaining: number | null = null;
  const listeners = new Set<Listener>();

  return {
    get: () => secondsRemaining,
    set(value: number | null) {
      if (value === secondsRemaining) return;
      secondsRemaining = value;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export const countdownStore = createCountdownStore();

export function useSecondsRemaining(): number | null {
  return useSyncExternalStore(countdownStore.subscribe, countdownStore.get);
}
