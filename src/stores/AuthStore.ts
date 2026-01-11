import { create } from "zustand";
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
  token: localStorage.getItem("sevenTeamAuth") || '',
  isAuthenticated: !!localStorage.getItem("sevenTeamAuth"),
  
  setToken: (token) => {
    localStorage.setItem("sevenTeamAuth", token);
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
