import { getCycleType } from "@/features/tasks/cycles";
import { useTaskState } from "@/features/tasks/hooks";
import type { TaskType } from "@/features/tasks/model";
import styles from "./styles.module.css";

const cycleLabel: Record<TaskType, string> = {
  workTime: "foco",
  shortBreakTime: "descanso curto",
  longBreakTime: "descanso longo",
};

export function Cycles() {
  const { currentCycle } = useTaskState();
  if (currentCycle === 0) return null;

  const cycles = Array.from({ length: currentCycle }, (_, index) => getCycleType(index + 1));

  return (
    <div className={styles.cycles}>
      <span id="cycles-label">Ciclos:</span>
      <ol className={styles.cycleDots} aria-labelledby="cycles-label">
        {cycles.map((type, index) => (
          <li
            key={index}
            className={`${styles.cycleDot} ${styles[type]}`}
            aria-label={`Ciclo ${index + 1}: ${cycleLabel[type]}`}
            title={`Ciclo ${index + 1}: ${cycleLabel[type]}`}
          />
        ))}
      </ol>
    </div>
  );
}
