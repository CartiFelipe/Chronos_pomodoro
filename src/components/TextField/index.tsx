import type { ComponentProps } from "react";
import styles from "./styles.module.css";

type TextFieldProps = {
  id: string;
  label: string;
} & ComponentProps<"input">;

export function TextField({ id, label, className, ...props }: TextFieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input id={id} className={[styles.input, className].filter(Boolean).join(" ")} {...props} />
    </div>
  );
}
