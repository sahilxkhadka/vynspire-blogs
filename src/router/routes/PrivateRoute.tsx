import { Suspense } from "react";
import { Navigate, Outlet } from "react-router";

import { useAuthContext } from "@/features/auth/hooks/use-auth";

export default function PrivateRoute() {
  const { userInfo } = useAuthContext();
  const token = userInfo?.token;
  return !token ? (
    <Navigate to='/login' replace />
  ) : (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Outlet />
    </Suspense>
  );
}
