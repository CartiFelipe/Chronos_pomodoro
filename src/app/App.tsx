import { RouterProvider } from "react-router";
import { MessagesContainer } from "@/components/MessagesContainer";
import { TaskProvider } from "@/features/tasks/TaskProvider";
import { TaskTimer } from "@/features/timer/TaskTimer";
import { router } from "./router";

export function App() {
  return (
    <TaskProvider>
      <TaskTimer />
      <RouterProvider router={router} />
      <MessagesContainer />
    </TaskProvider>
  );
}
