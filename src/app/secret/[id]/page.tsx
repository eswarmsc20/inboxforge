import type { Metadata } from "next";
import SecretViewerClient from "@/components/SecretViewerClient";

export const metadata: Metadata = {
  title: "View One-Time Secret — TempGo",
  description: "One-time encrypted burn-after-reading secret note on TempGo.",
  robots: { index: false, follow: false },
};

export default async function SecretViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SecretViewerClient id={id} />;
}
