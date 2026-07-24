"use client";

import Image from "next/image";
import {
  Zap,
  Shield,
  Cpu,
  Leaf,
  Cog,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/constants";
import { FadeUp, SplitText } from "@/components/animations";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Shield,
  Cpu,
  Leaf,
  Cog,
  HeartPulse,
};

export function IndustriesSection() {
  return (
    <section className="section-padding bg-secondary/30 relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16">
          <FadeUp>
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
              Industries
            </span>
          </FadeUp>
          <SplitText
            text="Industries We Serve"
            tag="h2"
            className="heading-lg text-white mb-6"
            delay={0.1}
          />
          <FadeUp delay={0.3}>
            <p className="body-lg max-w-2xl mx-auto">
              Powering critical sectors with strategic mineral solutions across the global economy.
            </p>
          </FadeUp>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry, i) => {
            const Icon = iconMap[industry.icon] || Zap;
            return (
              <FadeUp key={industry.title} delay={i * 0.1}>
                <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] card-lift cursor-pointer" data-cursor-hover>
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-lg bg-gold/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-gold group-hover:rotate-12 transition-transform duration-500" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      {industry.description}
                    </p>
                  </div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-gold/20 rounded-2xl transition-colors duration-500" />
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
