import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides & Tutorials — TempGo Disposable Email, QA API & MCP",
  description:
    "Developer guides and privacy tutorials on temporary email OTP verification, Playwright QA automation, and AI Agent MCP Server integration.",
};

export default function GuidesIndexPage() {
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
              Back to Temp Mail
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

      <main className="mx-auto max-w-5xl px-6 py-14">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          <BookOpen className="h-4 w-4" />
          TempGo Resource Hub
        </div>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Guides for Disposable Email, QA Testing &amp; AI Agents
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Practical tutorials on protecting your inbox privacy, automating OTP
          verification tests, and connecting AI agents to the TempGo MCP Server.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {guide.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-600">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {guide.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Read guide
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
