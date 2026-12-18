import type { ComponentProps, ReactNode } from "react";
import styles from "./styles.module.css";

type ButtonProps = {
  icon: ReactNode;
  color?: "green" | "red";
  /** Texto acessível obrigatório: os botões do app mostram apenas ícones. */
  "aria-label": string;
} & Omit<ComponentProps<"button">, "children">;

export function Button({ icon, color = "green", type = "button", className, ...props }: ButtonProps) {
  const classes = [styles.button, styles[color], className].filter(Boolean).join(" ");

  return (
    <button type={type} className={classes} title={props["aria-label"]} {...props}>
      {icon}
    </button>
  );
}
