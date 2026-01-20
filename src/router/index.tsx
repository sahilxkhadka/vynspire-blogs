import { lazy } from "react";
import { Route, Routes } from "react-router";

import * as path from "./path";

const PublicRoute = lazy(() => import("./routes/PublicRoute"));
const PrivateRoute = lazy(() => import("./routes/PrivateRoute"));

const AuthLayout = lazy(() => import("@/app/auth/layout"));
const LoginPage = lazy(() => import("@/app/auth/login"));
const RegisterPage = lazy(() => import("@/app/auth/register"));

const DashboardLoayout = lazy(() => import("@/app/dashboard/layout"));
const HomePage = lazy(() => import("@/app/dashboard/posts"));
const PostDetailPage = lazy(() => import("@/app/dashboard/posts/view"));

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
        <Route element={<DashboardLoayout />}>
          <Route path={path.HOME_ROUTE} element={<HomePage />} />
          <Route path={`${path.HOME_ROUTE}/:id`} element={<PostDetailPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
