import type { Metadata } from "next";
import "./globals.css";
import DisableContextMenu from "@/components/DisableContextMenu";

export const metadata: Metadata = {
  metadataBase: new URL("https://tempgo.app"),
  title: "TempGo — Instant Disposable Email, Private Inboxes, API & MCP Server",
  description:
    "Free instant @tempgo.app disposable email with zero sign-up, plus private custom inboxes, automated OTP extraction, REST API, and native MCP Server for AI agents.",
  keywords: [
    "temp mail",
    "disposable email",
    "temporary email",
    "tempgo",
    "otp email testing",
    "mcp email server",
    "ai agent email inbox",
    "private email inbox",
  ],
  openGraph: {
    title: "TempGo — Instant Disposable & Private Email for Developers & AI Agents",
    description:
      "Instant free @tempgo.app disposable email + custom private inboxes, auto OTP extraction, REST API & native MCP Server.",
    url: "https://tempgo.app",
    siteName: "TempGo",
    images: [{ url: "/logo.png", width: 926, height: 671, alt: "TempGo Logo" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TempGo — Instant Disposable Email + AI Agent MCP Server",
    description:
      "Free instant @tempgo.app temp email + private custom inboxes, auto OTP extraction & native MCP Server.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <DisableContextMenu />
        {children}
      </body>
    </html>
  );
}
