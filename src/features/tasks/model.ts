export type TaskType = "workTime" | "shortBreakTime" | "longBreakTime";

/** Duração, em minutos, de cada tipo de ciclo. */
export type Settings = Record<TaskType, number>;

export type Task = {
  id: string;
  name: string;
  type: TaskType;
  durationMinutes: number;
  startDate: number;
  /** Quando o timer chegou ao fim. */
  completeDate: number | null;
  /** Quando o usuário interrompeu a tarefa. */
  interruptDate: number | null;
};

/**
 * Estado global persistido. Só contém dados de domínio: a contagem regressiva
 * (que muda a cada segundo) vive fora daqui, em features/timer.
 */
export type TaskState = {
  tasks: Task[];
  /** Referência à tarefa ativa dentro de `tasks`, em vez de uma cópia do objeto. */
  activeTaskId: string | null;
  /** Posição no ciclo pomodoro, de 1 a 8 (0 antes da primeira tarefa). */
  currentCycle: number;
  settings: Settings;
};

export type TaskStatus = "completed" | "interrupted" | "inProgress" | "abandoned";
