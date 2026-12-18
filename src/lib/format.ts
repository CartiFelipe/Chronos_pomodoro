import { format } from "date-fns";

/** 125 -> "02:05". Valores negativos são tratados como zero. */
export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}

export function formatDateTime(timestamp: number): string {
  return format(new Date(timestamp), "dd/MM/yyyy HH:mm");
}
