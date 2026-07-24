"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mb-8">
              <motion.div
                className="w-16 h-16 mx-auto mb-6 relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
                <div
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold"
                  style={{ transform: `rotate(${progress * 3.6}deg)` }}
                />
              </motion.div>
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
                {SITE_CONFIG.name}
              </h1>
              <p className="text-gray-500 text-sm tracking-widest uppercase">Loading Experience</p>
            </div>

            <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <p className="text-gold text-xs mt-3 font-mono">{Math.min(Math.floor(progress), 100)}%</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
