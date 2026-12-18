import { describe, expect, it } from "vitest";
import { createCountdown, getNextTickDelay, getSecondsRemaining } from "./countdown";
import type { TimerEvent } from "./protocol";

/** Relógio e timers falsos: o tempo só avança quando o teste manda. */
function fakeScheduler(start = 0) {
  let now = start;
  let pending: { at: number; callback: () => void; id: number } | null = null;
  let nextId = 0;

  return {
    scheduler: {
      now: () => now,
      setTimeout: (callback: () => void, ms: number) => {
        pending = { at: now + ms, callback, id: ++nextId };
        return pending.id;
      },
      clearTimeout: (id: unknown) => {
        if (pending?.id === id) pending = null;
      },
    },
    /** Avança até o próximo timer disparar, mais um atraso opcional de entrega. */
    runNext(latency = 0) {
      if (!pending) return false;
      const { at, callback } = pending;
      pending = null;
      now = at + latency;
      callback();
      return true;
    },
    get delays() {
      return pending ? pending.at - now : null;
    },
  };
}

describe("cálculos de tempo", () => {
  it("arredonda os segundos restantes para cima e nunca fica negativo", () => {
    expect(getSecondsRemaining(10_000, 0)).toBe(10);
    expect(getSecondsRemaining(10_000, 1)).toBe(10);
    expect(getSecondsRemaining(10_000, 9_999)).toBe(1);
    expect(getSecondsRemaining(10_000, 10_000)).toBe(0);
    expect(getSecondsRemaining(10_000, 12_000)).toBe(0);
  });

  it("agenda o próximo tick na fronteira do segundo", () => {
    expect(getNextTickDelay(10_000, 0)).toBe(1_000);
    expect(getNextTickDelay(10_000, 250)).toBe(750);
    expect(getNextTickDelay(10_000, 9_900)).toBe(100);
  });
});

describe("createCountdown", () => {
  it("emite um tick por segundo e termina exatamente no fim", () => {
    const clock = fakeScheduler();
    const events: TimerEvent[] = [];
    createCountdown(clock.scheduler, (event) => events.push(event)).start(3_000);

    while (clock.runNext()) {
      /* avança até acabar */
    }

    expect(events).toEqual([
      { type: "tick", endDate: 3_000, secondsRemaining: 3 },
      { type: "tick", endDate: 3_000, secondsRemaining: 2 },
      { type: "tick", endDate: 3_000, secondsRemaining: 1 },
      { type: "done", endDate: 3_000 },
    ]);
  });

  it("não acumula atraso quando os timers disparam tarde", () => {
    const clock = fakeScheduler();
    const events: TimerEvent[] = [];
    createCountdown(clock.scheduler, (event) => events.push(event)).start(5_000);

    // Cada timer chega 40 ms atrasado; o seguinte compensa e mira a próxima fronteira.
    clock.runNext(40);
    expect(clock.delays).toBe(960);
    while (clock.runNext(40)) {
      /* avança */
    }

    expect(events.filter((event) => event.type === "tick")).toHaveLength(5);
    expect(events.at(-1)).toEqual({ type: "done", endDate: 5_000 });
  });

  it("um novo start substitui a contagem anterior", () => {
    const clock = fakeScheduler();
    const events: TimerEvent[] = [];
    const countdown = createCountdown(clock.scheduler, (event) => events.push(event));

    countdown.start(10_000);
    countdown.start(2_000);
    while (clock.runNext()) {
      /* avança */
    }

    expect(events.filter((event) => event.endDate === 10_000)).toHaveLength(1);
    expect(events.at(-1)).toEqual({ type: "done", endDate: 2_000 });
  });

  it("stop cancela a contagem sem emitir done", () => {
    const clock = fakeScheduler();
    const events: TimerEvent[] = [];
    const countdown = createCountdown(clock.scheduler, (event) => events.push(event));

    countdown.start(10_000);
    countdown.stop();

    expect(clock.runNext()).toBe(false);
    expect(events).toEqual([{ type: "tick", endDate: 10_000, secondsRemaining: 10 }]);
  });

  it("um endDate já vencido emite done imediatamente", () => {
    const clock = fakeScheduler(5_000);
    const events: TimerEvent[] = [];
    createCountdown(clock.scheduler, (event) => events.push(event)).start(1_000);

    expect(events).toEqual([{ type: "done", endDate: 1_000 }]);
  });
});

describe("countdownStore", () => {
  it("notifica só quando o valor muda", async () => {
    const { createCountdownStore } = await import("./countdownStore");
    const store = createCountdownStore();
    let calls = 0;
    const unsubscribe = store.subscribe(() => calls++);

    store.set(10);
    store.set(10);
    store.set(9);
    unsubscribe();
    store.set(8);

    expect(calls).toBe(2);
    expect(store.get()).toBe(8);
  });
});
