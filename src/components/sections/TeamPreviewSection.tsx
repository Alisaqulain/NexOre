"use client";

import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import { INDIAN_TEAM_MEMBERS } from "@/lib/constants";
import { FadeUp, SplitText, TiltCard } from "@/components/animations";
import { ProfilePlaceholder } from "@/components/ui/profile-placeholder";
import { Button } from "@/components/ui/button";

export function TeamPreviewSection() {
  const previewMembers = INDIAN_TEAM_MEMBERS.slice(0, 4);

  return (
    <section className="section-padding bg-secondary/50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <FadeUp>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-heading mb-4 block">
                Leadership
              </span>
            </FadeUp>
            <SplitText
              text="Meet Our Indian Team"
              tag="h2"
              className="heading-lg text-white"
              delay={0.1}
            />
          </div>
          <FadeUp delay={0.2}>
            <Link href="/indian-team" data-cursor-hover>
              <Button variant="outline" className="group gap-2">
                <Lock className="w-4 h-4" />
                Access Guest Area
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </FadeUp>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewMembers.map((member, i) => (
            <FadeUp key={member.id} delay={i * 0.1}>
              <TiltCard className="group glass rounded-2xl overflow-hidden card-lift glow-border">
                <ProfilePlaceholder name={member.name} className="aspect-[3/4] w-full" />
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-white group-hover:text-gold transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gold/80 text-sm mt-1">{member.role}</p>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
