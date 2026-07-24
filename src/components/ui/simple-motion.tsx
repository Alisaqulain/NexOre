"use client";

import { useEffect, useRef, useState } from "react";

interface FadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "none";
}

/** Minimal fade-in animation — no GSAP, no heavy motion. */
export function FadeIn({ children, className = "", delay = 0, direction = "none" }: FadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const translate = direction === "up" ? (visible ? "translateY(0)" : "translateY(24px)") : "none";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export const FadeUp = (props: Omit<FadeProps, "direction">) => (
  <FadeIn {...props} direction="up" />
);
