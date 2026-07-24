"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Mail, ArrowRight } from "lucide-react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md border border-white/15 bg-[#111111] p-8 md:p-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/logo.jpeg"
              alt="NexOre Global Trading"
              width={200}
              height={64}
              className="h-12 w-auto mx-auto object-contain"
              priority
            />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-white mb-1">Log In</h1>
          <p className="text-gray-400 text-sm">Partner portal access</p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4"
        >
          <div>
            <label htmlFor="login-email" className="block text-sm text-gray-400 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 pl-10 pr-4 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm text-gray-400 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 pl-10 pr-10 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-gold"
              />
              Remember me
            </label>
            <Link href="#" className="text-gold hover:text-gold-light text-sm">Forgot password?</Link>
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-gold text-black font-heading font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gold-light transition-colors"
          >
            Sign In
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-6">
          Need access?{" "}
          <Link href="/contact" className="text-gold hover:text-gold-light">Contact us</Link>
        </p>
      </div>
    </section>
  );
}
