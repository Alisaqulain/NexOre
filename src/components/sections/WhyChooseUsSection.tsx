"use client";

import { WHY_CHOOSE_US } from "@/lib/constants";
import { FadeUp, SplitText } from "@/components/animations";

export function WhyChooseUsSection() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16 md:mb-24">
          <FadeUp>
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
              Why Choose Us
            </span>
          </FadeUp>
          <SplitText
            text="Built on Trust, Driven by Excellence"
            tag="h2"
            className="heading-lg text-white mb-6"
            delay={0.1}
          />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold/50 via-gold/20 to-transparent md:-translate-x-1/2" />

          {WHY_CHOOSE_US.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
              <div
                className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block flex-1" />
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gold border-4 border-background md:-translate-x-1/2 z-10 glow-gold" />
                <div className={`flex-1 ml-16 md:ml-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-gold font-heading text-sm font-bold tracking-wider">{item.year}</span>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-white mt-1 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
