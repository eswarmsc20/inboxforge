import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Bot, Code2, Lock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "TempGo API & MCP Server Documentation — OTP Email Testing",
  description:
    "Official REST API and Model Context Protocol (MCP) documentation for TempGo. Automate OTP verification email testing and connect AI agents safely.",
  alternates: { canonical: "https://tempgo.app/api" },
};

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/public-inbox?address=tgo-xxxxxx@tempgo.app",
    auth: "None (Public)",
    desc: "Reads incoming emails from the last 2 hours for a randomized tgo-* temporary address, including auto-extracted otpCode values.",
  },
  {
    method: "GET",
    path: "/api/inboxes",
    auth: "Account Session",
    desc: "Lists all active private custom inboxes belonging to the signed-in account along with message counts and API key details.",
  },
  {
    method: "POST",
    path: "/api/inboxes",
    auth: "Account Session",
    desc: "Creates a new private @tempgo.app inbox (Starter allows up to 3 active inboxes; Pro allows unlimited).",
  },
  {
    method: "GET",
    path: "/api/inboxes/{id}",
    auth: "Account Session",
    desc: "Returns received messages for a specific inbox ordered newest-first, each with parsed otpCode when present.",
  },
  {
    method: "DELETE",
    path: "/api/inboxes/{id}",
    auth: "Account Session",
    desc: "Permanently deletes a private inbox and all messages inside it.",
  },
  {
    method: "POST",
    path: "/api/mcp",
    auth: "JSON-RPC 2.0",
    desc: "Native Model Context Protocol (MCP) endpoint exposing list_inboxes, create_inbox, and get_latest_otp tools for AI agents.",
  },
];

export default function ApiDocsPage() {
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
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <Code2 className="h-3.5 w-3.5" />
            Developer Documentation
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            TempGo REST API &amp; MCP Server
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Automate OTP verification testing in Playwright, Cypress, or
            Selenium — and give autonomous AI agents safe, receive-only{" "}
            <code className="font-mono text-slate-900">@tempgo.app</code>{" "}
            inboxes via our built-in JSON-RPC MCP endpoint.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Mail className="h-4 w-4 text-blue-600" />
              <p className="mt-2 text-xs font-bold text-slate-900">Base URL</p>
              <p className="mt-0.5 font-mono text-xs text-slate-600">
                https://tempgo.app
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Bot className="h-4 w-4 text-emerald-600" />
              <p className="mt-2 text-xs font-bold text-slate-900">
                MCP Endpoint
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-600">
                POST /api/mcp
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Lock className="h-4 w-4 text-indigo-600" />
              <p className="mt-2 text-xs font-bold text-slate-900">
                Security Model
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                100% receive-only • 2h / 7d auto-delete
              </p>
            </div>
          </div>

          {/* Endpoint Reference */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">
              API Endpoints
            </h2>
            <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
              {ENDPOINTS.map((ep) => (
                <div
                  key={`${ep.method}-${ep.path}`}
                  className="bg-white p-4 sm:flex sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                          ep.method === "GET"
                            ? "bg-emerald-100 text-emerald-800"
                            : ep.method === "POST"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {ep.method}
                      </span>
                      <code className="break-all font-mono text-xs font-semibold text-slate-900">
                        {ep.path}
                      </code>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {ep.desc}
                    </p>
                  </div>
                  <span className="mt-2 inline-block shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 sm:mt-0">
                    {ep.auth}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Example */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">
              Quick Example — Read a Public Temporary Inbox
            </h2>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
{`curl "https://tempgo.app/api/public-inbox?address=tgo-abc123@tempgo.app"

// Sample JSON response:
{
  "address": "tgo-abc123@tempgo.app",
  "domain": "tempgo.app",
  "messages": [
    {
      "from": "no-reply@example.com",
      "subject": "Your verification code is 481920",
      "otpCode": "481920",
      "receivedAt": "2026-12-30T12:00:00.000Z"
    }
  ]
}`}
            </pre>
          </section>

          {/* MCP Example */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">
              MCP Server Tools (JSON-RPC 2.0)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Send a <code className="font-mono">POST</code> request to{" "}
              <code className="font-mono">https://tempgo.app/api/mcp</code> with{" "}
              <code className="font-mono">tools/list</code> or{" "}
              <code className="font-mono">tools/call</code>:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
{`curl -X POST "https://tempgo.app/api/mcp" \\
  -H "Content-Type: application/json" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/list"
  }'

// Available tools:
// - list_inboxes
// - create_inbox (args: { alias, label? })
// - get_latest_otp (args: { inboxId })`}
            </pre>
          </section>

          {/* CTA */}
          <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h3 className="text-base font-bold text-slate-900">
              Need Unlimited Private Inboxes &amp; Dedicated API Access?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Start free with 3 private inboxes, or upgrade to Pro ($9/mo) for
              unlimited custom <code className="font-mono">@tempgo.app</code>{" "}
              addresses and higher testing volume.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                Open Dashboard &amp; API Key
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                Read Integration Guides
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
