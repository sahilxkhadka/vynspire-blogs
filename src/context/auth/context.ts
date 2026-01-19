import { createContext, type Dispatch, type SetStateAction } from "react";

export type TUser = {
  email: string;
  token: string;
};

export interface AuthContextType {
  userInfo: TUser | null;
  setUserInfo: Dispatch<SetStateAction<TUser | null>>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
