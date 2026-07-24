import Link from "next/link";
import { ABOUT_INTRO } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";

export function AboutPreviewSection() {
  return (
    <section
      className="relative py-28 md:py-36 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80)",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <FadeUp>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">{ABOUT_INTRO}</p>
          <Link
            href="/about"
            className="inline-block text-gold text-sm uppercase tracking-widest font-medium border border-gold/40 px-8 py-3 hover:bg-gold hover:text-black transition-colors duration-200"
          >
            Learn More
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
