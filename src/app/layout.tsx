import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import DisableContextMenu from "@/components/DisableContextMenu";

export const metadata: Metadata = {
  metadataBase: new URL("https://tempgo.app"),
  alternates: {
    canonical: "https://tempgo.app",
  },
  title: "TempGo (Temp Go) — Free Instant Disposable Email, OTP Extractor & MCP Server",
  description:
    "TempGo (Temp Go) gives you free instant @tempgo.app disposable temporary email with zero sign-up, plus private custom inboxes, automated OTP extraction, REST API & AI Agent MCP Server.",
  keywords: [
    "temp go",
    "tempgo",
    "tempgo.app",
    "temp mail",
    "free temporary email",
    "disposable email",
    "temporary email for otp",
    "otp email testing",
    "mcp email server",
    "ai agent email inbox",
    "private email inbox",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "TempGo (Temp Go) — Free Instant Disposable Email & AI Agent MCP Server",
    description:
      "Instant free @tempgo.app disposable email + custom private inboxes, auto OTP extraction, REST API & native MCP Server.",
    url: "https://tempgo.app",
    siteName: "TempGo",
    images: [{ url: "/logo.png", width: 926, height: 671, alt: "TempGo Logo" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@TempGo_Mail",
    creator: "@TempGo_Mail",
    title: "TempGo (Temp Go) — Free Disposable Email + AI Agent MCP Server",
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
        <Analytics />
      </body>
    </html>
  );
}
