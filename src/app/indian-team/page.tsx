import type { Metadata } from "next";
import { IndianTeamContent } from "./IndianTeamContent";

export const metadata: Metadata = {
  title: "Indian Team",
  description:
    "Meet the Indian leadership team at NexOre Global Trading — password-protected guest area for authorized personnel.",
};

export default function IndianTeamPage() {
  return <IndianTeamContent />;
}
