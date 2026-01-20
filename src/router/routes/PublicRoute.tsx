import { Suspense } from "react";
import { Navigate, Outlet } from "react-router";

import { useAuthContext } from "@/features/auth/hooks/use-auth";
import { HOME_ROUTE } from "../path";

export default function PublicRoute() {
  const { userInfo } = useAuthContext();
  const token = userInfo?.token;
  return token ? (
    <Navigate to={HOME_ROUTE} replace />
  ) : (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Outlet />
    </Suspense>
  );
}
