import { Routes, Route } from "react-router";
import { lazy } from "react";

import * as path from "./path";
import AuthLayout from "@/app/auth/layout";

const PublicRoute = lazy(() => import("./routes/PublicRoute"));
const PrivateRoute = lazy(() => import("./routes/PrivateRoute"));

const LoginPage = lazy(() => import("@/app/auth/login"));
const RegisterPage = lazy(() => import("@/app/auth/register"));

const HomePage = lazy(() => import("@/app/home"));

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={path.LOGIN_ROUTE} element={<LoginPage />} />
          <Route path={path.REGISTER_ROUTE} element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<PrivateRoute />}>
        <Route path={path.HOME_ROUTE} element={<HomePage />} />
      </Route>
    </Routes>
  );
}
