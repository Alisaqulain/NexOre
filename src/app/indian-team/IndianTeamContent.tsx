"use client";

import { INDIAN_TEAM_MEMBERS } from "@/lib/constants";
import { GuestPasswordGate } from "@/components/auth/GuestPasswordGate";
import { ProfilePlaceholder } from "@/components/ui/profile-placeholder";
import { FadeUp } from "@/components/ui/simple-motion";
import { ContactSection } from "@/components/sections/ContactSection";

export function IndianTeamContent() {
  return (
    <GuestPasswordGate>
      <section className="bg-black pt-32 pb-12 md:pt-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <FadeUp>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
              Indian Team
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="bg-[#111111] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {INDIAN_TEAM_MEMBERS.map((member, i) => (
              <FadeUp key={member.id} delay={i * 80}>
                <article className="border border-white/15 overflow-hidden group bg-black">
                  <div className="overflow-hidden">
                    <ProfilePlaceholder
                      name={member.name}
                      className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-white">{member.name}</h3>
                    <p className="text-gold text-sm mt-1 mb-4">{member.role}</p>
                    <ul className="space-y-1.5">
                      {member.responsibilities.map((item, idx) => (
                        <li key={idx} className="text-gray-400 text-sm leading-relaxed flex gap-2">
                          <span className="text-gold shrink-0">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </GuestPasswordGate>
  );
}
