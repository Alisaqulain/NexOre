"use client";

import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";
import { ContactSection } from "@/components/sections/ContactSection";

export function ServicesContent() {
  return (
    <>
      <section className="bg-black pt-32 pb-12 md:pt-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeUp>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
              Services
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="bg-black pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-0">
          {SERVICES.map((service, i) => (
            <FadeUp key={service.id} delay={i * 60}>
              <article
                className={`grid md:grid-cols-2 gap-0 border border-white/15 ${
                  i > 0 ? "border-t-0" : ""
                }`}
              >
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[280px] overflow-hidden group">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center bg-[#111111]">
                  <h2 className="font-heading text-xl md:text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
                  <Link
                    href="/contact"
                    className="inline-block self-start text-gold text-xs uppercase tracking-widest border border-gold/40 px-5 py-2 hover:bg-gold hover:text-black transition-colors duration-200"
                  >
                    Learn More
                  </Link>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
