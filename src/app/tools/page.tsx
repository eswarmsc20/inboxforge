import type { Metadata } from "next";
import DevToolsClient from "@/components/DevToolsClient";

export const metadata: Metadata = {
  title:
    "Free Dev & Privacy Tools — Password Generator, API Key, JSON Formatter, JWT Decoder & Base64 | TempGo",
  description:
    "100% client-side free developer tools by TempGo: cryptographically strong password & API key generator, JSON formatter & validator, JWT token decoder, and UTF-8 Base64 encoder/decoder.",
  keywords: [
    "password generator",
    "api key generator",
    "json formatter",
    "json validator",
    "jwt decoder online",
    "base64 encode decode",
    "developer privacy tools",
    "tempgo tools",
  ],
  alternates: { canonical: "https://tempgo.app/tools" },
};

export default function ToolsPage() {
  return <DevToolsClient />;
}
