"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
  variant?: "success" | "error";
}

/** Animated toast notification — auto-dismisses after 4 seconds. */
export function Toast({ message, visible, onClose, variant = "success" }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 px-6 py-4 rounded-2xl glass glow-border shadow-2xl min-w-[280px]"
          role="status"
          aria-live="polite"
        >
          <CheckCircle
            className={`w-5 h-5 shrink-0 ${variant === "success" ? "text-green-400" : "text-red-400"}`}
          />
          <span className="text-white text-sm font-medium flex-1">{message}</span>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
