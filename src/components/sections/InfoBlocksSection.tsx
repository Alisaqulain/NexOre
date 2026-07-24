import Link from "next/link";
import { HOME_INFO_BLOCKS } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";

export function InfoBlocksSection() {
  return (
    <section className="bg-black py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {HOME_INFO_BLOCKS.map((block, i) => (
            <FadeUp key={block.title} delay={i * 100}>
              <article className="text-center md:text-left">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-white uppercase tracking-wider mb-4">
                  {block.title}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{block.description}</p>
                <Link
                  href={block.href}
                  className="inline-block text-gold text-sm uppercase tracking-widest font-medium border border-gold/40 px-6 py-2 hover:bg-gold hover:text-black transition-colors duration-200"
                >
                  More Info
                </Link>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
