import type { Metadata } from "next";
import WebhookInspectorClient from "@/components/WebhookInspectorClient";

export const metadata: Metadata = {
  title: "TempGo Webhook Tester & Inspector — Free Online Webhook Debugger",
  description:
    "Instant free webhook testing URL to inspect HTTP POST, GET, PUT, PATCH & DELETE payloads, JSON bodies, and signature headers from Stripe, Razorpay, GitHub, and Dodo Payments.",
  alternates: { canonical: "https://tempgo.app/webhook" },
};

export default function WebhookPage() {
  return <WebhookInspectorClient />;
}
