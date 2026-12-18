import { RouterProvider } from "react-router";
import { MessagesContainer } from "@/components/MessagesContainer";
import { TaskProvider } from "@/features/tasks/TaskProvider";
import { router } from "./router";

export function App() {
  return (
    <TaskProvider>
      <RouterProvider router={router} />
      <MessagesContainer />
    </TaskProvider>
  );
}
