"use client";

import { usePathname } from "next/navigation";
import { useLenis } from "@/hooks/useLenis";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAuth();

  const isLoginPage = pathname === "/login";
  const isGuestGate = pathname === "/indian-team" && !isAuthenticated && !isLoading;
  const isChangePassword = pathname === "/change-password";
  const showChrome = !isLoginPage && !isGuestGate && !isChangePassword;

  useLenis();

  return (
    <>
      {showChrome && <Navbar />}
      <main>{children}</main>
      {showChrome && <Footer />}
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppShell>{children}</AppShell>
    </AuthProvider>
  );
}
