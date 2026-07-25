"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import { FadeUp, SplitText } from "@/components/animations";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "aerospace", label: "Aerospace" },
  { id: "energy", label: "Energy" },
  { id: "mining", label: "Mining" },
  { id: "refinery", label: "Refinery" },
  { id: "logistics", label: "Logistics" },
  { id: "trade", label: "Trade" },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.category === activeFilter).slice(0, 4);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <FadeUp>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
                Our Projects
              </span>
            </FadeUp>
            <SplitText
              text="Global Impact Through Excellence"
              tag="h2"
              className="heading-lg text-white"
              delay={0.1}
            />
          </div>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-heading font-medium transition-all duration-300",
                    activeFilter === filter.id
                      ? "bg-gold text-background"
                      : "glass text-gray-400 hover:text-white hover:border-gold/30"
                  )}
                  data-cursor-hover
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </FadeUp>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href="/projects" className="group block" data-cursor-hover>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] card-lift">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                      <span className="text-gold text-xs tracking-widest uppercase mb-2 font-heading">
                        {project.category}
                      </span>
                      <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </div>
                      <p className="text-gray-400 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        {project.description}
                      </p>
                      <div className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                        <ArrowUpRight className="w-5 h-5 text-gold" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <FadeUp delay={0.4} className="text-center mt-12">
          <Link href="/projects" className="btn-outline inline-flex" data-cursor-hover>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
