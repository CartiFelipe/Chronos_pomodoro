import type { TimerEvent } from "./protocol";

const MS_PER_SECOND = 1000;

export type Scheduler = {
  now: () => number;
  setTimeout: (callback: () => void, ms: number) => unknown;
  clearTimeout: (handle: unknown) => void;
};

/** Segundos restantes arredondados para cima: "00:01" até o último milissegundo. */
export function getSecondsRemaining(endDate: number, now: number): number {
  return Math.max(0, Math.ceil((endDate - now) / MS_PER_SECOND));
}

/**
 * Quanto falta até o número exibido mudar. Agendar até essa fronteira, em vez
 * de esperar sempre 1000 ms, impede que o atraso dos timers se acumule.
 */
export function getNextTickDelay(endDate: number, now: number): number {
  const remainingMs = endDate - now;
  if (remainingMs <= 0) return 0;
  return remainingMs % MS_PER_SECOND || MS_PER_SECOND;
}

/**
 * Motor da contagem regressiva, sem dependência do ambiente do worker:
 * relógio e timers são injetados, o que permite testá-lo de forma determinística.
 */
export function createCountdown(scheduler: Scheduler, emit: (event: TimerEvent) => void) {
  let handle: unknown = null;

  function stop() {
    if (handle !== null) scheduler.clearTimeout(handle);
    handle = null;
  }

  function start(endDate: number) {
    // Um novo start substitui a contagem anterior, nunca é ignorado.
    stop();

    const tick = () => {
      const now = scheduler.now();
      const secondsRemaining = getSecondsRemaining(endDate, now);

      if (secondsRemaining === 0) {
        handle = null;
        emit({ type: "done", endDate });
        return;
      }

      emit({ type: "tick", endDate, secondsRemaining });
      handle = scheduler.setTimeout(tick, getNextTickDelay(endDate, now));
    };

    tick();
  }

  return { start, stop };
}
