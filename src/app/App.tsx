import { RouterProvider } from "react-router";
import { MessagesContainer } from "@/components/MessagesContainer";
import { router } from "./router";

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <MessagesContainer />
    </>
  );
}
