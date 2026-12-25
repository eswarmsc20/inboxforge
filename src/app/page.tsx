import Link from "next/link";
import {
  Mail,
  ShieldCheck,
  Code2,
  Bot,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Lock,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                InboxForge
              </span>
              <span className="ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                API + MCP
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-900">
              How it works
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
            <Link href="/legal/privacy" className="hover:text-slate-900">
              Privacy
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Receive-only • 100% Privacy-First • Built-in MCP Server
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Your private{" "}
              <span className="text-blue-600">@inboxforge.io</span> inbox for QA
              &amp; AI agents
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Spin up isolated, receive-only email addresses in seconds. Extract
              OTP verification codes automatically via dashboard, REST API, or
              Model Context Protocol (MCP) — while your real email stays private
              forever.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Receive-only (Zero spam risk)
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Arrives in seconds
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                7-day auto-delete
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Create Free Inbox
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                View Pricing
              </a>
            </div>
          </div>

          {/* Live Preview Card (Clean Dashboard Aesthetic) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Your private address
                  </p>
                  <p className="font-mono text-sm font-bold text-slate-900">
                    qa-sandbox@inboxforge.io
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Live Preview
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/40 p-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-600 text-xs font-bold text-white">
                    A
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Your sign-in code is{" "}
                      <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-blue-700">
                        481920
                      </span>
                    </p>
                    <p className="text-xs text-slate-500">
                      no-reply@acme-saas.dev
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-600">2m</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-xs font-bold text-white">
                    C
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Confirm your staging email address
                    </p>
                    <p className="text-xs text-slate-500">
                      alerts@ci-pipeline.dev
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-400">1h</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
                    D
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Workspace invite code: 905218
                    </p>
                    <p className="text-xs text-slate-500">
                      bot-auth@devcloud.io
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-400">3h</span>
              </div>
            </div>
          </div>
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
                desc: "Pick any custom prefix (e.g. qa-login@inboxforge.io) and your private inbox goes live instantly.",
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

      {/* Footer with Full Legal Links */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Lock className="h-4 w-4 text-blue-600" />
            <span>© {new Date().getFullYear()} InboxForge. Receive-only privacy infrastructure.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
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
          </div>
        </div>
      </footer>
    </div>
  );
}
