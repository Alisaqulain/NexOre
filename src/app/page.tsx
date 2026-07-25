import { HeroSection } from "@/components/sections/HeroSection";
import { InfoBlocksSection } from "@/components/sections/InfoBlocksSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { OurClientsSection } from "@/components/sections/OurClientsSection";
import { LeadershipQuoteSection } from "@/components/sections/LeadershipQuoteSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InfoBlocksSection />
      <AboutPreviewSection />
      <OurClientsSection />
      <LeadershipQuoteSection />
      <ContactSection />
    </>
  );
}
