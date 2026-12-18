import { createCountdown } from "./countdown";
import type { TimerCommand, TimerEvent } from "./protocol";

// Tipagem mínima do escopo do worker, sem conflitar com a lib "DOM" do projeto.
const workerScope = globalThis as unknown as {
  postMessage: (event: TimerEvent) => void;
  onmessage: ((event: MessageEvent<TimerCommand>) => void) | null;
};

const countdown = createCountdown(
  {
    now: () => Date.now(),
    setTimeout: (callback, ms) => setTimeout(callback, ms),
    clearTimeout: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
  },
  (event) => workerScope.postMessage(event)
);

workerScope.onmessage = ({ data: command }) => {
  if (command.type === "start") countdown.start(command.endDate);
  else countdown.stop();
};
