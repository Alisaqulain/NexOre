import { CEO_QUOTE } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";

export function LeadershipQuoteSection() {
  return (
    <section className="bg-[#111111] py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <FadeUp>
          <blockquote className="text-white text-lg md:text-2xl font-light leading-relaxed italic mb-8">
            &ldquo;{CEO_QUOTE.quote}&rdquo;
          </blockquote>
          <p className="font-heading text-gold font-semibold text-lg">{CEO_QUOTE.name}</p>
          <p className="text-gray-400 text-sm uppercase tracking-widest mt-1">{CEO_QUOTE.role}</p>
        </FadeUp>
      </div>
    </section>
  );
}
