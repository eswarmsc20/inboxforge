import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Flame,
  Mail,
  ShieldCheck,
  Webhook,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About TempGo — Privacy-First Disposable Email, Secret Notes & Webhook Tester",
  description:
    "Learn about TempGo (operated by Cynethra), providing receive-only disposable email, zero-knowledge burn-after-reading secret notes, developer webhook testing, OTP extraction, and native MCP infrastructure.",
  alternates: { canonical: "https://tempgo.app/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-800 bg-[#111827] text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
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

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            About TempGo
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy &amp; Developer Utility Tools for Humans &amp; AI Agents
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            <strong>TempGo</strong> (operated by <strong>Cynethra</strong>) was
            built to solve everyday privacy and developer workflows cleanly:
            receive-only temporary email for OTPs and QA staging, zero-knowledge
            burn-after-reading secret notes, and an instant webhook inspector —
            all without exposing your real Gmail or paying enterprise prices.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <h2 className="mt-3 text-sm font-bold text-slate-900">
                Receive-Only Temp Email
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                No outbound SMTP sending. Free addresses auto-delete after 2
                hours; private inboxes auto-purge after 7 days.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <Flame className="h-5 w-5 text-amber-600" />
              <h2 className="mt-3 text-sm font-bold text-slate-900">
                Zero-Knowledge Secret Notes
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Client-side AES-256-GCM encrypted links for sharing passwords
                and API keys that self-destruct after one read.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <Webhook className="h-5 w-5 text-blue-600" />
              <h2 className="mt-3 text-sm font-bold text-slate-900">
                Webhook Inspector &amp; Tester
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Free debugging URLs to capture HTTP payloads, headers, and JSON
                events with automatic 24-hour expiration.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <Zap className="h-5 w-5 text-sky-600" />
              <h2 className="mt-3 text-sm font-bold text-slate-900">
                Built for Speed
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Powered by Cloudflare Email Routing, Vercel edge hosting, and
                Supabase with automatic OTP extraction.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:col-span-2">
              <Bot className="h-5 w-5 text-indigo-600" />
              <h2 className="mt-3 text-sm font-bold text-slate-900">
                AI Agent Ready (REST API + MCP)
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Native JSON-RPC MCP Server lets Claude, Cursor, and autonomous
                workflows create isolated inboxes and fetch verification codes
                safely.
              </p>
            </div>
          </div>

          <section className="mt-10 border-t border-slate-200 pt-8">
            <h2 className="text-lg font-bold text-slate-900">Contact &amp; Support</h2>
            <p className="mt-2 text-sm text-slate-600">
              Questions, feature requests, or privacy inquiries? Reach our team
              at{" "}
              <a
                href="mailto:support@tempgo.app"
                className="inline-flex items-center gap-1 font-mono font-semibold text-blue-600 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                support@tempgo.app
              </a>
              .
            </p>
          </section>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Try Free Temp Mail
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/secret"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
            >
              Try Secret Notes
            </Link>
            <Link
              href="/webhook"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-300 bg-blue-50 px-5 py-2.5 text-xs font-bold text-blue-800 hover:bg-blue-100"
            >
              Try Webhook Tester
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              Read Developer Guides
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
