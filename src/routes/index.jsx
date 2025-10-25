import { createBrowserRouter } from "react-router";
import Dashboard from "../dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoutes";
import Home from "../pages/home";
import { lazy } from "react";

const PhycraticsDashboard = lazy(() => import("../pages/Phycratics/Layout"));
const psychiatristUsers = lazy(() => import("../pages/Phycratics/Users"));
const Notification = lazy(() => import("../pages/Phycratics/Notification"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/psychiatrist/dashboard",
        element: <PhycraticsDashboard />,
      },
      {
        path: "psychiatrist/user",
        element: <psychiatristUsers />
      },
      {
        path: "psychiatrist/notification",
        element: <Notification />
      }

    ],
  },
]);
