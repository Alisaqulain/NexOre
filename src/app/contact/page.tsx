import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact NexOre Global Trading — 42 Kingsway, Holborn, London WC2B 6EX, United Kingdom.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-black pt-32 pb-4 md:pt-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
            Contact
          </h1>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
