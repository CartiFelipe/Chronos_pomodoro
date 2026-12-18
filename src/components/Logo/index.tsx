import { TimerIcon } from "lucide-react";
import { Link } from "react-router";
import styles from "./styles.module.css";

export function Logo() {
  return (
    <div className={styles.logo}>
      <Link className={styles.logoLink} to="/" aria-label="Chronos, ir para a página inicial">
        <TimerIcon aria-hidden />
        <span>Chronos</span>
      </Link>
    </div>
  );
}
