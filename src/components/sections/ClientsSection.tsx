"use client";

import { CLIENTS } from "@/lib/constants";
import { FadeUp, SplitText, Marquee } from "@/components/animations";

export function ClientsSection() {
  return (
    <section className="section-padding overflow-hidden">
      <div className="container-custom mb-12">
        <div className="text-center">
          <FadeUp>
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
              Trusted By
            </span>
          </FadeUp>
          <SplitText
            text="Our Global Partners"
            tag="h2"
            className="heading-lg text-white"
            delay={0.1}
          />
        </div>
      </div>

      <FadeUp delay={0.3}>
        <Marquee items={CLIENTS} />
      </FadeUp>
      <div className="mt-4">
        <Marquee items={[...CLIENTS].reverse()} reverse />
      </div>
    </section>
  );
}
