import { Bounce, ToastContainer } from "react-toastify";

export function MessagesContainer() {
  return (
    <ToastContainer
      position="top-center"
      autoClose={8000}
      newestOnTop={false}
      closeOnClick
      pauseOnFocusLoss
      pauseOnHover
      draggable
      theme="light"
      transition={Bounce}
    />
  );
}
