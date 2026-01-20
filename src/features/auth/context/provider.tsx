"use client";
import { useState } from "react";

import useLocalStorage from "@/hooks/use-local-storage";
import { LOGIN_ROUTE } from "@/router/path";
import { useNavigate } from "react-router";
import { AuthContext, type TUser } from "./context";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [storedUser] = useLocalStorage("user");
  const [userInfo, setUserInfo] = useState<TUser | null>(
    storedUser ? { email: storedUser.email, token: storedUser.token } : null,
  );

  const navigate = useNavigate();

  const logout = () => {
    setUserInfo(null);
    localStorage.removeItem("user");
    navigate(LOGIN_ROUTE);
  };

  return (
    <AuthContext.Provider value={{ userInfo, setUserInfo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
