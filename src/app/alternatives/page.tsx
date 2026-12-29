import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";

export const metadata: Metadata = {
  title: "TempGo Alternatives & Comparison — Temp Mail, QA Testing & MCP",
  description:
    "Compare TempGo with legacy disposable email and QA sandbox tools. See why developers and AI agent builders pick TempGo for auto OTP extraction and MCP support.",
  alternates: { canonical: "https://tempgo.app/alternatives" },
};

const ROWS = [
  {
    feature: "Zero-login instant disposable email",
    tempgo: true,
    legacyFree: true,
    qaSandboxes: false,
  },
  {
    feature: "Mobile QR code inbox sync",
    tempgo: true,
    legacyFree: true,
    qaSandboxes: false,
  },
  {
    feature: "Private custom @tempgo.app inboxes",
    tempgo: true,
    legacyFree: "Limited / Paid",
    qaSandboxes: true,
  },
  {
    feature: "Automatic OTP code extraction",
    tempgo: true,
    legacyFree: false,
    qaSandboxes: "Higher tiers",
  },
  {
    feature: "Built-in AI Agent MCP Server",
    tempgo: true,
    legacyFree: false,
    qaSandboxes: false,
  },
  {
    feature: "Receive-only spam safety & auto-delete",
    tempgo: "2h public / 7d private",
    legacyFree: "Short window",
    qaSandboxes: "Varies",
  },
  {
    feature: "Pro pricing",
    tempgo: "$9/mo (unlimited inboxes)",
    legacyFree: "~$10/mo",
    qaSandboxes: "$15–$99+/mo",
  },
];

function renderCell(val: boolean | string) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <Check className="h-4 w-4" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return <span className="text-xs font-medium text-slate-700">{val}</span>;
}

export default function AlternativesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-800 bg-[#111827] text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 font-bold">
            <img
              src="/logo.png"
              alt="TempGo Logo"
              className="h-8 w-auto object-contain"
            />
            <span>TempGo</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Comparison
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How TempGo Compares to Typical Alternatives
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Most disposable email sites only serve humans with basic inboxes,
            while enterprise QA sandboxes cost $15–$99/month. TempGo bridges
            both in one clean platform.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900 text-white">
                <th className="px-6 py-4 font-semibold">Feature</th>
                <th className="bg-blue-600 px-6 py-4 font-bold">
                  TempGo (tempgo.app)
                </th>
                <th className="px-6 py-4 font-semibold">
                  Typical Temp-Mail Sites
                </th>
                <th className="px-6 py-4 font-semibold">
                  Enterprise QA Sandboxes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {row.feature}
                  </td>
                  <td className="bg-blue-50/40 px-6 py-4 font-semibold">
                    {renderCell(row.tempgo)}
                  </td>
                  <td className="px-6 py-4">{renderCell(row.legacyFree)}</td>
                  <td className="px-6 py-4">{renderCell(row.qaSandboxes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6 text-center">
          <h2 className="text-lg font-bold text-slate-900">
            Ready to try TempGo free?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Start instantly on the homepage — no sign-up required.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Open Free Temp Mail
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              Explore Guides
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
