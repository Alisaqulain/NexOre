"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, RotateCcw, ArrowLeft } from "lucide-react";
import { PasswordManager } from "@/lib/password-manager";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Toast } from "@/components/ui/toast";

function ChangePasswordForm() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showFields, setShowFields] = useState({ old: false, new: false, confirm: false });
  const [error, setError] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    setIsSubmitting(true);
    const isOldValid = await PasswordManager.verifyPassword(oldPassword);
    if (!isOldValid) {
      setError("Old password does not match the current password.");
      setIsSubmitting(false);
      return;
    }
    await PasswordManager.setPassword(newPassword);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setToastVisible(true);
    setIsSubmitting(false);
    setTimeout(() => setToastVisible(false), 4000);
  };

  const handleReset = async () => {
    await PasswordManager.resetToDefault();
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  };

  const fields = [
    { key: "old" as const, label: "Old Password", value: oldPassword, set: setOldPassword },
    { key: "new" as const, label: "New Password", value: newPassword, set: setNewPassword },
    { key: "confirm" as const, label: "Confirm Password", value: confirmPassword, set: setConfirmPassword },
  ];

  return (
    <>
      <section className="min-h-screen bg-black pt-28 pb-20 px-4">
        <div className="max-w-md mx-auto">
          <Link href="/indian-team" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold text-sm mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Indian Team
          </Link>

          <div className="border border-white/15 bg-[#111111] p-8">
            <div className="flex items-center gap-3 mb-8">
              <Lock className="w-6 h-6 text-gold" />
              <h1 className="font-heading text-xl font-bold text-white">Change Password</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {fields.map(({ key, label, value, set }) => (
                <div key={key}>
                  <label htmlFor={key} className="block text-sm text-gray-400 mb-1">{label}</label>
                  <div className="relative">
                    <input
                      id={key}
                      type={showFields[key] ? "text" : "password"}
                      required
                      value={value}
                      onChange={(e) => set(e.target.value)}
                      className="w-full h-11 px-4 pr-10 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowFields((p) => ({ ...p, [key]: !p[key] }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      {showFields[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}

              {error && <p className="text-red-400 text-sm" role="alert">{error}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-gold text-black font-heading font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Updating..." : "Update Password"}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full h-11 border border-white/20 text-white text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:border-gold/40 hover:text-gold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset to Default Password
              </button>
            </form>
          </div>
        </div>
      </section>

      <Toast message="Password Updated Successfully" visible={toastVisible} onClose={() => setToastVisible(false)} />
    </>
  );
}

export function ChangePasswordContent() {
  return (
    <ProtectedRoute redirectTo="/indian-team">
      <ChangePasswordForm />
    </ProtectedRoute>
  );
}
