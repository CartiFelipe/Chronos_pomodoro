/**
 * Contrato entre a thread principal e o worker.
 * Todo evento carrega o `endDate` a que se refere: assim a thread principal
 * descarta mensagens atrasadas de uma contagem que já foi parada ou trocada.
 */
export type TimerCommand = { type: "start"; endDate: number } | { type: "stop" };

export type TimerEvent =
  { type: "tick"; endDate: number; secondsRemaining: number } | { type: "done"; endDate: number };
