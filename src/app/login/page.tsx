import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Secure login portal for NexOre Global Trading partners and clients.",
};

export default function LoginPage() {
  return <LoginForm />;
}
