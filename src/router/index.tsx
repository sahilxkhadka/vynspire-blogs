import { Routes, Route } from "react-router";

import * as path from "./path";
import { lazy } from "react";

const LoginPage = lazy(() => import("@/app/auth/login"));
const RegisterPage = lazy(() => import("@/app/auth/register"));

export default function AppRouter() {
  return (
    <Routes>
      <Route path={path.LOGIN_ROUTE} element={<LoginPage />} />
      <Route path={path.REGISTER_ROUTE} element={<RegisterPage />} />
    </Routes>
  );
}
