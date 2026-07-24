"use client";

import { STATS } from "@/lib/constants";
import { useCounter } from "@/hooks/useCounter";
import { FadeUp } from "@/components/animations";

function StatItem({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { display, ref } = useCounter({ end: value, suffix, duration: 2500 });

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-gold mb-2">
        {display}
      </div>
      <p className="text-gray-400 text-sm md:text-base tracking-wide uppercase">{label}</p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="relative py-20 md:py-28 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-radial from-gold/[0.03] via-transparent to-transparent" />
      <div className="container-custom px-4 md:px-8 relative">
        <FadeUp>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
