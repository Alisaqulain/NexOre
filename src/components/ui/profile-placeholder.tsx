"use client";

import { cn } from "@/lib/utils";

interface ProfilePlaceholderProps {
  name: string;
  className?: string;
}

/** Generates initials-based avatar placeholder for team members without photos. */
export function ProfilePlaceholder({ name, className }: ProfilePlaceholderProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-gradient-to-br from-gold/20 via-gold/10 to-accent-blue/10 border border-gold/20",
        className
      )}
      aria-hidden="true"
    >
      <span className="font-heading text-3xl md:text-4xl font-bold text-gold/70">{initials}</span>
    </div>
  );
}
