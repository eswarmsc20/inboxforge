import type { Metadata } from "next";
import "./globals.css";
import DisableContextMenu from "@/components/DisableContextMenu";

export const metadata: Metadata = {
  title: "TempGo — Private Email Inboxes for Developers, QA & AI Agents",
  description:
    "Instant receive-only @tempgo.app private email inboxes with auto-extracted OTP codes, REST API, and built-in MCP Server for AI agents. Privacy-first with 7-day auto-deletion.",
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
