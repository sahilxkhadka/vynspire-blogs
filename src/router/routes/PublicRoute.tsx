import { Navigate, Outlet } from "react-router";
import { Suspense } from "react";

import useLocalStorage from "@/hooks/useLocalStorage";
import { HOME_ROUTE } from "../path";

export default function PublicRoute() {
  const [user] = useLocalStorage("user");
  const token = user?.token;
  return token ? (
    <Navigate to={HOME_ROUTE} replace />
  ) : (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Outlet />
    </Suspense>
  );
}
