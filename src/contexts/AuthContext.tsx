import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "teacher" | "student" | null;

interface AuthContextType {
  role: UserRole;
  login: (role: UserRole) => void;
  logout: () => void;
  userName: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const roleNames: Record<string, string> = {
  admin: "Dr. Admin",
  teacher: "Prof. Sunita Agarwal",
  student: "Aarav Sharma",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);

  const login = (r: UserRole) => setRole(r);
  const logout = () => setRole(null);
  const userName = role ? roleNames[role] : "";

  return (
    <AuthContext.Provider value={{ role, login, logout, userName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
