import { createBrowserRouter } from "react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { AboutPomodoro } from "@/pages/AboutPomodoro";
import { History } from "@/pages/History";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "history", element: <History /> },
      { path: "about-pomodoro", element: <AboutPomodoro /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
