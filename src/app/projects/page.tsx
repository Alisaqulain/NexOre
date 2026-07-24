import type { Metadata } from "next";
import { ProjectsContent } from "./ProjectsContent";

export const metadata: Metadata = {
  title: "Projects",
  description: "NexOre Global Trading global projects in mining, refinery, logistics, and international trade.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
