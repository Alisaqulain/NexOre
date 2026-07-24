"use client";

import Image from "next/image";
import { ABOUT_INTRO, EXECUTIVE_LEADERSHIP } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";
import { ContactSection } from "@/components/sections/ContactSection";

export function AboutContent() {
  return (
    <>
      {/* Page title */}
      <section className="bg-black pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeUp>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
              About
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Two-column intro */}
      <section className="bg-black pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <FadeUp>
              <p className="text-gray-400 text-sm leading-relaxed">{ABOUT_INTRO}</p>
            </FadeUp>
            <FadeUp delay={100}>
              <div className="relative aspect-[4/3] overflow-hidden border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80"
                  alt="NexOre Global Trading office"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Our Team / Leadership Board */}
      <section className="bg-[#111111] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeUp className="mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-2">Our Team</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
              Leadership Board
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-8">
            {EXECUTIVE_LEADERSHIP.map((leader, i) => (
              <FadeUp key={leader.id} delay={i * 80}>
                <article className="border border-white/15 overflow-hidden group">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6 bg-black">
                    <h3 className="font-heading text-lg font-semibold text-white">{leader.name}</h3>
                    <p className="text-gold text-sm mt-1 mb-3">{leader.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{leader.bio}</p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
