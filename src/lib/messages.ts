import { toast } from "react-toastify";
import { Dialog } from "@/components/Dialog";

/**
 * Fachada sobre o react-toastify: o resto do app não conhece a biblioteca,
 * então trocá-la no futuro afeta só este arquivo.
 */
export const messages = {
  success: (message: string) => toast.success(message),
  error: (message: string) => toast.error(message),
  warning: (message: string) => toast.warning(message),
  info: (message: string) => toast.info(message),
  dismiss: () => toast.dismiss(),
  /** Abre um diálogo de confirmação; o callback roda fora de qualquer efeito, como um event handler. */
  confirm: (question: string, onAnswer: (confirmed: boolean) => void) =>
    toast(Dialog, {
      data: question,
      onClose: (confirmed) => onAnswer(confirmed === true),
      autoClose: false,
      closeOnClick: false,
      closeButton: false,
      draggable: false,
    }),
};
