import type { Metadata } from "next";
import SecretCreatorClient from "@/components/SecretCreatorClient";

export const metadata: Metadata = {
  title: "TempGo Secret Notes — Burn-After-Reading Encrypted Links",
  description:
    "Share passwords, API keys, and sensitive notes with zero-knowledge AES-256-GCM one-time links that permanently self-destruct after being read once.",
  alternates: { canonical: "https://tempgo.app/secret" },
};

export default function SecretPage() {
  return <SecretCreatorClient />;
}
