"use client";

import Link from "next/link";
import {
  Gem,
  Factory,
  Globe,
  Target,
  Truck,
  Lightbulb,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { FadeUp, SplitText, TiltCard } from "@/components/animations";

const iconMap: Record<string, LucideIcon> = {
  Gem,
  Factory,
  Globe,
  Target,
  Truck,
  Lightbulb,
};

export function ServicesSection() {
  return (
    <section className="section-padding bg-secondary/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-[120px]" />

      <div className="container-custom relative">
        <div className="text-center mb-16 md:mb-20">
          <FadeUp>
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
              Our Services
            </span>
          </FadeUp>
          <SplitText
            text="Comprehensive Mineral Solutions"
            tag="h2"
            className="heading-lg text-white mb-6"
            delay={0.1}
          />
          <FadeUp delay={0.3}>
            <p className="body-lg max-w-2xl mx-auto">
              End-to-end services spanning extraction, processing, trading, and strategic consultancy.
            </p>
          </FadeUp>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Gem;
            return (
              <FadeUp key={service.id} delay={i * 0.1}>
                <Link href="/services" data-cursor-hover>
                  <TiltCard className="group relative glass rounded-2xl p-8 h-full card-lift glow-border cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-500">
                      <Icon className="w-7 h-7 text-gold group-hover:rotate-12 transition-transform duration-500" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn More
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ boxShadow: "inset 0 0 30px rgba(212, 175, 55, 0.05)" }}
                    />
                  </TiltCard>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
