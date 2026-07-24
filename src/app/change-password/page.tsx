import type { Metadata } from "next";
import { ChangePasswordContent } from "./ChangePasswordContent";

export const metadata: Metadata = {
  title: "Change Password",
  description: "Update guest area password for NexOre Global Trading authorized personnel.",
  robots: { index: false, follow: false },
};

export default function ChangePasswordPage() {
  return <ChangePasswordContent />;
}
