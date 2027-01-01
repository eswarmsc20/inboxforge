import Link from "next/link";
import {
  ShieldCheck,
  Code2,
  Bot,
  Clock,
  CheckCircle2,
  Lock,
  Mail,
  Flame,
  ArrowRight,
  Webhook,
  Wrench,
} from "lucide-react";
import PublicTempMailBox from "@/components/PublicTempMailBox";
import NewYearBanner from "@/components/NewYearBanner";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Global SEO & AI Search Structured Data (WebSite, Organization, SoftwareApplication) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "TempGo",
              alternateName: ["Temp Go", "TempGo App", "tempgo.app"],
              url: "https://tempgo.app",
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "TempGo",
              url: "https://tempgo.app",
              logo: "https://tempgo.app/logo.png",
              email: "support@tempgo.app",
              sameAs: ["https://x.com/TempGo_Mail"],
            },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "TempGo",
              alternateName: "Temp Go",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              url: "https://tempgo.app",
              description:
                "Receive-only instant disposable temporary email, automatic OTP extractor, QA testing REST API, and native MCP Server for AI agents.",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            },
          ]),
        }}
      />
      {/* Top Seasonal Greeting Banner (auto-hides after Jan 7, 2027) */}
      <NewYearBanner />
      {/* Top Navbar — Sleek Dark Slate/Cement Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#111827] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="TempGo Logo"
              className="h-9 w-auto object-contain"
            />
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                TempGo
              </span>
              <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                API + MCP
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 lg:flex xl:gap-6">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <Link
              href="/secret"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              <Flame className="h-3.5 w-3.5" />
              Secret Notes
            </Link>
            <Link
              href="/webhook"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-300 transition hover:text-blue-200"
            >
              <Webhook className="h-3.5 w-3.5" />
              Webhook
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 font-semibold text-indigo-300 transition hover:text-indigo-200"
            >
              <Wrench className="h-3.5 w-3.5" />
              Tools
            </Link>
            <Link href="/guides" className="transition hover:text-white">
              Guides
            </Link>
            <Link href="/legal/privacy" className="transition hover:text-white">
              Privacy
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-emerald-400"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section — Clean & Direct Instant Temp Mail Box */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-8">
          {/* Quick Tool Switcher — Visible on both Mobile & Desktop */}
          <div className="mb-5 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white sm:px-4 sm:text-sm">
                <Mail className="h-4 w-4 text-emerald-400" />
                Temp Email
              </span>
              <Link
                href="/secret"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 sm:px-4 sm:text-sm"
              >
                <Flame className="h-4 w-4 text-emerald-600" />
                Secret Notes
              </Link>
              <Link
                href="/webhook"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 sm:px-4 sm:text-sm"
              >
                <Webhook className="h-4 w-4 text-blue-600" />
                Webhook
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 sm:px-4 sm:text-sm"
              >
                <Wrench className="h-4 w-4 text-indigo-600" />
                Dev Tools
                <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700">
                  New
                </span>
              </Link>
            </div>
          </div>

          <PublicTempMailBox />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Built for Modern Developers &amp; Autonomous Agents
          </h2>
          <p className="mt-3 text-slate-600">
            Clean, compliant email testing infrastructure with zero telecom
            headaches.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bot className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              Native MCP Server
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Connect Claude, Cursor, or custom AI agents directly to create
              inboxes and read OTP codes autonomously.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Code2 className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              Simple REST API
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Automate Playwright, Cypress, or Selenium E2E sign-up flows with a
              single HTTP call and auto-parsed OTPs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              Receive-Only Safety
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              No outbound SMTP means zero spam abuse, strict Acceptable Use
              enforcement, and high deliverability.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              7-Day Auto-Delete
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Messages are automatically scrubbed after 7 days. Minimal data
              collection, GDPR-friendly by design.
            </p>
          </div>
        </div>

        {/* Free Utility Tools Highlight Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Link
            href="/secret"
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 transition hover:border-emerald-300 hover:bg-emerald-50"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Zero-Knowledge Secret Notes
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Share passwords, API keys, and private notes via AES-256-GCM
                  encrypted links that permanently self-destruct after one read.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition group-hover:bg-emerald-600">
              Open Secret Notes
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/webhook"
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/60 p-6 transition hover:border-blue-300 hover:bg-blue-50"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Webhook className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">
                    Webhook Inspector &amp; Tester
                  </h3>
                  <span className="rounded-full bg-blue-600/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                    New
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Get a free endpoint URL to inspect HTTP requests, headers, and
                  JSON payloads from Stripe, Razorpay, GitHub, or cURL in real time.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition group-hover:bg-blue-600">
              Open Webhook Tester
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Client-Side Dev Tools Suite Highlight Banner */}
        <Link
          href="/tools"
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 transition hover:border-indigo-300 hover:bg-indigo-50 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">
                  Free Client-Side Dev &amp; Privacy Tools
                </h3>
                <span className="rounded-full bg-indigo-600/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700">
                  New
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Password &amp; API Key Generator (with 1-click Secret Link sharing),
                JSON Formatter, JWT Decoder &amp; Base64 Encoder — 100% in your browser.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition group-hover:bg-indigo-600">
            Open Dev Tools
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-200 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">
            How it works
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Claim your address",
                desc: "Pick any custom prefix (e.g. qa-login@tempgo.app) and your private inbox goes live instantly.",
              },
              {
                step: "2",
                title: "Connect API or MCP",
                desc: "Use the web dashboard, REST API, or plug our MCP URL directly into your AI agent workflow.",
              },
              {
                step: "3",
                title: "Receive codes instantly",
                desc: "Verification emails arrive in seconds with OTP codes highlighted for 1-click copy or JSON extraction.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-slate-600">
            Start free. Upgrade only when your testing or AI agents scale.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {/* Free */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Starter</h3>
              <p className="mt-1 text-sm text-slate-500">
                For solo developers &amp; quick testing
              </p>
              <p className="mt-6 text-4xl font-extrabold text-slate-900">
                $0
                <span className="text-base font-normal text-slate-500">
                  /month
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />3 Private
                  Inboxes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  50 emails / month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Auto OTP Extraction
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  7-day auto-retention
                </li>
              </ul>
            </div>
            <Link
              href="/dashboard"
              className="mt-8 block rounded-xl border border-slate-300 py-3 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Start Free
            </Link>
          </div>

          {/* Pro */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-blue-600 bg-white p-8 shadow-lg shadow-blue-600/10">
            <span className="absolute -top-3.5 right-6 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
              Most Popular
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pro Builder</h3>
              <p className="mt-1 text-sm text-slate-500">
                For QA automation &amp; AI agents
              </p>
              <p className="mt-6 text-4xl font-extrabold text-slate-900">
                $9
                <span className="text-base font-normal text-slate-500">
                  /month
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Unlimited Private Inboxes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  5,000 emails / month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Full REST API + Webhooks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Dedicated MCP Server access
                </li>
              </ul>
            </div>
            <Link
              href="/dashboard?tab=billing"
              className="mt-8 block rounded-xl bg-blue-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Get Pro Builder
            </Link>
          </div>

          {/* Team */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Team</h3>
              <p className="mt-1 text-sm text-slate-500">
                For engineering &amp; QA teams
              </p>
              <p className="mt-6 text-4xl font-extrabold text-slate-900">
                $29
                <span className="text-base font-normal text-slate-500">
                  /month
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Everything in Pro
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Bring your own custom domain
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  50,000 emails / month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Priority support &amp; SLA
                </li>
              </ul>
            </div>
            <Link
              href="/dashboard?tab=billing"
              className="mt-8 block rounded-xl border border-slate-300 py-3 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Upgrade to Team
            </Link>
          </div>
        </div>
      </section>

      {/* SEO FAQ Section + Google FAQPage JSON-LD Structured Data */}
      <section className="border-t border-slate-200 bg-white py-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is TempGo disposable temporary email?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "TempGo provides instant receive-only @tempgo.app temporary email addresses for fast OTP verification, QA testing, and AI agent workflows without exposing your personal Gmail.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How long are emails stored on TempGo?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Free homepage temporary emails (tgo-*@tempgo.app) are automatically deleted after 2 hours. Private dashboard inboxes auto-delete messages after 7 days or immediately when you click Delete.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can AI agents like Claude or Cursor read OTP codes with TempGo?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. TempGo includes a native JSON-RPC Model Context Protocol (MCP) Server at https://tempgo.app/api/mcp so AI agents can create inboxes and extract verification codes autonomously.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is TempGo safe and receive-only?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. TempGo is strictly receive-only with no outbound SMTP sending, protecting against spam abuse while maintaining GDPR-friendly automatic deletion.",
                  },
                },
              ],
            }),
          }}
        />
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Everything you need to know about TempGo temporary email, privacy
              &amp; MCP integration.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                q: "What is TempGo disposable temporary email?",
                a: "TempGo gives you instant receive-only @tempgo.app addresses to receive OTPs, sign-up links, and QA test emails while keeping your real inbox 100% private.",
              },
              {
                q: "How long are incoming emails kept?",
                a: "Free homepage addresses (tgo-*@tempgo.app) automatically purge messages after 2 hours. Private dashboard inboxes auto-delete after 7 days, or anytime you delete them.",
              },
              {
                q: "How does the AI Agent MCP Server work?",
                a: "Connect Claude, Cursor, or custom AI agents to https://tempgo.app/api/mcp so they can create testing addresses and fetch auto-extracted OTP codes autonomously.",
              },
              {
                q: "Can I use TempGo for banking or government portals?",
                a: "No. Per our Acceptable Use Policy, TempGo is designed for QA testing, privacy sign-ups, and AI sandboxes — never for banking, crypto exchanges, or government accounts.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/guides"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Read our developer &amp; privacy guides →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer with Full Legal Links */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Lock className="h-4 w-4 text-blue-600" />
            <span>© {new Date().getFullYear()} TempGo (Operated by Cynethra). Receive-only privacy infrastructure.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <Link href="/about" className="hover:text-slate-900">
              About
            </Link>
            <Link href="/alternatives" className="hover:text-slate-900">
              Compare
            </Link>
            <Link href="/secret" className="hover:text-slate-900">
              Secret Notes
            </Link>
            <Link href="/webhook" className="hover:text-slate-900">
              Webhook Tester
            </Link>
            <Link href="/tools" className="hover:text-slate-900">
              Dev Tools
            </Link>
            <Link href="/api" className="hover:text-slate-900">
              API &amp; MCP
            </Link>
            <Link href="/guides" className="hover:text-slate-900">
              Guides
            </Link>
            <Link href="/legal/terms" className="hover:text-slate-900">
              Terms of Service
            </Link>
            <Link href="/legal/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
            <Link href="/legal/acceptable-use" className="hover:text-slate-900">
              Acceptable Use
            </Link>
            <Link href="/legal/refund" className="hover:text-slate-900">
              Refund Policy
            </Link>
            <a
              href="https://x.com/TempGo_Mail"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              X (@TempGo_Mail)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
