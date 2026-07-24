import type { Metadata } from "next";
import { ServicesContent } from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description: "NexOre Global Trading services — rare earth minerals, industrial materials, international trading, and more.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
