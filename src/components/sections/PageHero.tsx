"use client";

import { motion } from "framer-motion";
import { SplitText } from "@/components/animations";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  backgroundImage?: string;
}

export function PageHero({
  title,
  subtitle,
  breadcrumb,
  backgroundImage = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
}: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
      </div>

      <div className="relative z-10 container-custom text-center px-4 py-20">
        {breadcrumb && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4"
          >
            {breadcrumb}
          </motion.p>
        )}
        <SplitText text={title} tag="h1" className="heading-xl text-white mb-6" delay={0.2} />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="body-lg max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
