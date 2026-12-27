import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Billing Webhook — Supports Dodo Payments (Standard Webhooks) & Lemon Squeezy
 * Automatically upgrades/downgrades a user's `profiles.plan` in Supabase upon payment.
 *
 * Dodo Payments Setup -> Developer -> Webhooks:
 * URL: https://tempgo.app/api/billing/webhook
 * Events: subscription.active, subscription.renewed, subscription.cancelled, subscription.expired, payment.succeeded
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const payload = JSON.parse(rawBody);

    // Support both Dodo Payments (`type` + `data`) and Lemon Squeezy (`meta.event_name`)
    const eventType: string =
      payload?.type || payload?.meta?.event_name || "";
    const data = payload?.data || {};
    const attrs = data?.attributes || data;

    const userEmail: string = (
      attrs?.customer?.email ||
      attrs?.customer_email ||
      attrs?.user_email ||
      payload?.meta?.custom_data?.email ||
      ""
    )
      .trim()
      .toLowerCase();

    if (!userEmail) {
      return NextResponse.json(
        { error: "Missing customer email in billing webhook payload" },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Supabase admin client unavailable" },
        { status: 500 }
      );
    }

    const productLabel = String(
      attrs?.product_name ||
        attrs?.variant_name ||
        attrs?.product_id ||
        attrs?.metadata?.plan ||
        ""
    ).toLowerCase();

    let nextPlan: "free" | "pro" | "team" | null = null;

    if (
      eventType === "subscription.active" ||
      eventType === "subscription.renewed" ||
      eventType === "payment.succeeded" ||
      eventType === "order_created" ||
      eventType === "subscription_created" ||
      eventType === "subscription_updated"
    ) {
      const status = String(attrs?.status || "active").toLowerCase();
      if (status === "expired" || status === "cancelled" || status === "failed") {
        nextPlan = "free";
      } else if (productLabel.includes("team")) {
        nextPlan = "team";
      } else {
        nextPlan = "pro";
      }
    } else if (
      eventType === "subscription.expired" ||
      eventType === "subscription.cancelled" ||
      eventType === "subscription_expired"
    ) {
      nextPlan = "free";
    }

    if (nextPlan) {
      const { error } = await admin
        .from("profiles")
        .update({ plan: nextPlan })
        .eq("email", userEmail);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({
      ok: true,
      event: eventType,
      email: userEmail,
      plan: nextPlan,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Billing webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
