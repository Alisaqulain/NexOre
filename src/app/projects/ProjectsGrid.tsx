"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/constants";
import { FadeUp } from "@/components/animations";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[0] | null>(null);

  const filtered =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <FadeUp>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-heading font-medium transition-all duration-300",
                  activeCategory === cat.id
                    ? "bg-gold text-background shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                    : "glass text-gray-400 hover:text-white"
                )}
                data-cursor-hover
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeUp>

        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="break-inside-avoid"
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  className="group w-full text-left glass rounded-2xl overflow-hidden card-lift glow-border"
                  data-cursor-hover
                >
                  <div className={`relative overflow-hidden ${i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[3/4]"}`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-gold text-xs tracking-widest uppercase font-heading">
                        {project.category}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-white mt-1 group-hover:text-gold transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-4xl p-0">
            <div className="relative aspect-video">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>
            <div className="p-8">
              <DialogHeader>
                <span className="text-gold text-xs tracking-widest uppercase font-heading">
                  {selectedProject.category}
                </span>
                <DialogTitle className="text-2xl md:text-3xl mt-2">
                  {selectedProject.title}
                </DialogTitle>
                {selectedProject.missionCode && (
                  <p className="text-gray-300 text-sm uppercase tracking-widest mt-2">
                    {selectedProject.missionCodeLabel
                      ? `${selectedProject.missionCodeLabel}: ${selectedProject.missionCode}`
                      : `Mission Code: ${selectedProject.missionCode}`}
                  </p>
                )}
              </DialogHeader>
              <div className="flex flex-wrap gap-4 mt-4 mb-6">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 text-gold" />
                  {selectedProject.location}
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4 text-gold" />
                  {selectedProject.year}
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">{selectedProject.description}</p>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
