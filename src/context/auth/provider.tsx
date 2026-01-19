"use client";
import { useState } from "react";

import useLocalStorage from "@/hooks/useLocalStorage";
import { AuthContext, type TUser } from "./context";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [storedUser] = useLocalStorage("user");

  const [userInfo, setUserInfo] = useState<TUser | null>(
    storedUser ? { email: storedUser.email, token: storedUser.token } : null,
  );
  console.log("🚀 ~ AuthProvider ~ userInfo:", userInfo);

  return (
    <AuthContext.Provider value={{ userInfo, setUserInfo }}>
      {children}
    </AuthContext.Provider>
  );
}
