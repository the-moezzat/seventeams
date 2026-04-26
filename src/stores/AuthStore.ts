import { create } from "zustand";
import { AUTH_TOKEN_KEY } from "@/constants/authStorage";
import { Permission, hasPermission, hasAnyPermission, clearAuthData } from "@/utils/permissions";

type State = {
  token: string;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
};

const useAuthStore = create<State>((set, get) => ({
  token: localStorage.getItem(AUTH_TOKEN_KEY) || "",
  isAuthenticated: !!localStorage.getItem(AUTH_TOKEN_KEY),
  
  setToken: (token) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    set({ token, isAuthenticated: !!token });
  },
  
  logout: () => {
    clearAuthData();
    set({ token: '', isAuthenticated: false });
  },
  
  hasPermission: (permission: Permission) => hasPermission(permission),
  
  hasAnyPermission: (permissions: Permission[]) => hasAnyPermission(permissions),
}));

export default useAuthStore;
