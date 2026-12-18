import beepUrl from "@/assets/audios/beep.mp3";

let audio: HTMLAudioElement | null = null;

export function playBeep() {
  audio ??= new Audio(beepUrl);
  audio.currentTime = 0;
  // Sem interação prévia na página (ex.: tarefa retomada após reload) o navegador pode bloquear o som.
  audio.play().catch(() => {});
}
