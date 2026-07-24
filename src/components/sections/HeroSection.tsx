"use client";

import { SITE_CONFIG } from "@/lib/constants";
import { FadeIn } from "@/components/ui/simple-motion";
import { Logo } from "@/components/layout/Logo";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video with slow zoom on load */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover animate-hero-zoom"
          poster="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&q=80"
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_24fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 pt-24 pb-16 max-w-4xl mx-auto">
        <FadeIn>
          <Logo href="/" size="lg" className="mx-auto mb-8" priority />
        </FadeIn>
        <FadeIn delay={150}>
          <h1 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 uppercase tracking-wide">
            {SITE_CONFIG.tagline}
          </h1>
        </FadeIn>
        <FadeIn delay={300}>
          <h2 className="font-heading text-xl md:text-3xl lg:text-4xl font-light text-white/90 tracking-wide">
            Move Smarter and Faster
          </h2>
        </FadeIn>
      </div>
    </section>
  );
}
