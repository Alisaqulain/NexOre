"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PasswordManager } from "@/lib/password-manager";

interface AuthContextValue {
  /** Whether the guest session is active (current page visit only). */
  isAuthenticated: boolean;
  /** True while initializing password storage on mount. */
  isLoading: boolean;
  /** Attempt login with a password; returns true on success. */
  login: (password: string) => Promise<boolean>;
  /** End the in-memory guest session (e.g. when leaving the protected page). */
  endSession: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      await PasswordManager.initialize();
      PasswordManager.clearLegacySession();
      setIsLoading(false);
    };
    init();
  }, []);

  const login = useCallback(async (password: string): Promise<boolean> => {
    const valid = await PasswordManager.verifyPassword(password);
    if (valid) {
      setIsAuthenticated(true);
    }
    return valid;
  }, []);

  const endSession = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, isLoading, login, endSession }),
    [isAuthenticated, isLoading, login, endSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook to access guest-area authentication state and actions. */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
