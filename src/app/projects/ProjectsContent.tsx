"use client";

import Image from "next/image";
import { PROJECTS } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";
import { ContactSection } from "@/components/sections/ContactSection";

export function ProjectsContent() {
  return (
    <>
      <section className="bg-black pt-32 pb-12 md:pt-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeUp>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
              Projects
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="bg-black pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <FadeUp key={project.id} delay={i * 80}>
              <article className="group border border-white/10 overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-gold text-xs uppercase tracking-widest mb-1">{project.category}</p>
                    {project.missionCode && (
                      <p className="text-gray-300 text-xs uppercase tracking-widest mb-1">
                        {project.missionCodeLabel
                          ? `${project.missionCodeLabel}: ${project.missionCode}`
                          : `Mission Code: ${project.missionCode}`}
                      </p>
                    )}
                    <h2 className="font-heading text-lg font-bold text-white">{project.title}</h2>
                    <p className="text-gray-400 text-sm mt-2 line-clamp-3">{project.description}</p>
                  </div>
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
