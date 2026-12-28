import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, ArrowRight } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found — TempGo" };

  return {
    title: `${guide.title} | TempGo`,
    description: guide.description,
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `https://tempgo.app/guides/${guide.slug}`,
      type: "article",
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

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
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Guides
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
            <span className="text-slate-400">Updated {guide.publishedAt}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
            {guide.title}
          </h1>
          <p className="mt-3 text-base text-slate-600">{guide.description}</p>

          <div className="mt-8 space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-slate-900">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
                  {sec.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {sec.code && (
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    {sec.code}
                  </pre>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h3 className="text-base font-bold text-slate-900">
              Try TempGo Free Right Now
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Get an instant disposable @tempgo.app address with zero sign-up,
              or create private inboxes with REST API &amp; MCP Server access.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                Open Free Temp Mail
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                Open Private Dashboard
              </Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
