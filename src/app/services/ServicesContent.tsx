"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { SERVICES, type Service } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";
import { ContactSection } from "@/components/sections/ContactSection";
import { cn } from "@/lib/utils";

function BookingUnavailableModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-unavailable-title"
        className="relative w-full max-w-xl bg-[#ececec] px-8 py-10 md:px-12 md:py-12 shadow-2xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 text-black/70 hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <p
            id="booking-unavailable-title"
            className="mx-auto max-w-md text-base leading-relaxed text-black md:text-lg"
          >
            Sorry, this service is not yet available for online bookings.
            <br />
            Please contact us for more information.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-10 w-full max-w-xs bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-black/90"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  index,
  onBook,
}: {
  service: Service;
  index: number;
  onBook: () => void;
}) {
  const isBlue = service.accent === "blue";
  const accentBorder = isBlue ? "border-[#4a7fd4]" : "border-gold";
  const accentLine = isBlue ? "bg-[#4a7fd4]" : "bg-gold";
  const accentText = isBlue ? "text-[#6b9ae8]" : "text-gold";

  return (
    <FadeUp delay={index * 80}>
      <article className="grid overflow-hidden border border-white/10 md:grid-cols-2 md:items-stretch">
        <div className="relative min-h-[280px] bg-black sm:min-h-[320px] md:min-h-[360px]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="relative flex flex-col justify-center bg-[#0a0a0a] p-8 md:p-10 lg:p-12">
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-20",
              isBlue
                ? "bg-[linear-gradient(125deg,transparent_0%,rgba(74,127,212,0.35)_100%)]"
                : "bg-[linear-gradient(125deg,transparent_0%,rgba(212,175,55,0.25)_100%)]"
            )}
          />

          <div className="relative z-10 max-w-lg">
            <h2 className="font-heading text-xl font-bold uppercase leading-snug tracking-wide text-white md:text-2xl lg:text-[1.65rem]">
              {service.title}
            </h2>
            <div className={cn("mt-4 h-px w-16", accentLine)} />
            <p className="mt-5 text-sm text-gray-300 md:text-base">{service.duration}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-400 md:text-base">
              {service.description}
            </p>
            <button
              type="button"
              onClick={onBook}
              className={cn(
                "mt-8 inline-flex items-center gap-3 border px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/5",
                accentBorder
              )}
            >
              Request to Book
              <ArrowRight className={cn("h-4 w-4", accentText)} />
            </button>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

export function ServicesContent() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <>
      <section className="bg-black pt-32 pb-12 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeUp>
            <h1 className="font-heading text-4xl font-bold uppercase tracking-wide text-white md:text-5xl">
              Services
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="bg-black pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl space-y-8 px-4 md:space-y-10 md:px-8">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              onBook={() => setBookingModalOpen(true)}
            />
          ))}
        </div>
      </section>

      <BookingUnavailableModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      <ContactSection />
    </>
  );
}
