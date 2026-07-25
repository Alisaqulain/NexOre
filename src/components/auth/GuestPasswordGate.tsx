"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Logo } from "@/components/layout/Logo";

interface GuestPasswordGateProps {
  children: React.ReactNode;
}

/** Password gate for the Indian Team guest area. */
export function GuestPasswordGate({ children }: GuestPasswordGateProps) {
  const { isAuthenticated, isLoading, login, endSession } = useAuth();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      endSession();
    };
  }, [endSession]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);
    const success = await login(password);
    if (!success) {
      setError(true);
      setPassword("");
    }
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <div className="animate-fade-in">{children}</div>;
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md border border-white/15 bg-[#111111] p-8 md:p-10">
        <div className="flex justify-center mb-8">
          <Logo href="/" size="md" />
        </div>

        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Guest Area</h1>
          <p className="text-gray-400 text-sm">Please enter the password below.</p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          autoComplete="off"
          animate={error ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-5"
        >
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter password"
              required
              autoFocus
              autoComplete="off"
              name="guest-area-access"
              data-1p-ignore
              data-lpignore="true"
              className="w-full h-12 pl-11 pr-11 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-red-400 text-sm text-center"
                role="alert"
              >
                Incorrect Password
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isSubmitting || !password}
            className="w-full h-12 bg-gold text-black font-heading font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gold-light transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Verifying..." : (
              <>
                Access Guest Area
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
