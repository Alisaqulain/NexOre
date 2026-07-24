import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "About NexOre Global Trading — London-based global mineral trading company and leadership team.",
};

export default function AboutPage() {
  return <AboutContent />;
}
