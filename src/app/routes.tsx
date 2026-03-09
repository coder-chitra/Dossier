import React from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { AuthLayout } from "./layouts/AuthLayout";
import { MainLayout } from "./layouts/MainLayout";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { CreateDossierPage } from "./pages/CreateDossierPage";
import { ViewDossierPage } from "./pages/ViewDossierPage";
import { TraineesPage } from "./pages/TraineesPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
    ],
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "trainees", element: <TraineesPage /> },
      { path: "create-dossier", element: <CreateDossierPage /> },
      { path: "dossier/:id", element: <ViewDossierPage /> },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);