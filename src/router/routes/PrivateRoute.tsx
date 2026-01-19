import { Navigate, Outlet } from "react-router";
import { Suspense } from "react";

import useLocalStorage from "@/hooks/useLocalStorage";

export default function PrivateRoute() {
  const [user] = useLocalStorage("user");
  const token = user?.token;
  return !token ? (
    <Navigate to='/login' replace />
  ) : (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Outlet />
    </Suspense>
  );
}
