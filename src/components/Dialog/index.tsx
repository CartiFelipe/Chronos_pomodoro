import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import type { ToastContentProps } from "react-toastify";
import { Button } from "@/components/Button";
import styles from "./styles.module.css";

export function Dialog({ closeToast, data }: ToastContentProps<string>) {
  return (
    <div className={styles.container} role="alertdialog" aria-label={data}>
      <p>{data}</p>

      <div className={styles.buttonsContainer}>
        <Button onClick={() => closeToast(true)} icon={<ThumbsUpIcon aria-hidden />} aria-label="Confirmar" />
        <Button
          onClick={() => closeToast(false)}
          icon={<ThumbsDownIcon aria-hidden />}
          color="red"
          aria-label="Cancelar"
        />
      </div>
    </div>
  );
}
