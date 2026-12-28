import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Unified Billing Webhook — Supports Razorpay, Dodo Payments & Lemon Squeezy
 * Automatically upgrades/downgrades a user's `profiles.plan` in Supabase upon payment.
 *
 * Razorpay Setup -> Account & Settings -> Webhooks -> Add New Webhook:
 * URL: https://tempgo.app/api/billing/webhook
 * Events: payment.captured, payment_link.paid, subscription.activated, subscription.charged, subscription.cancelled
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const payload = JSON.parse(rawBody);

    // Detect event type across Razorpay (`event`), Dodo (`type`), and Lemon Squeezy (`meta.event_name`)
    const eventType: string =
      payload?.event || payload?.type || payload?.meta?.event_name || "";

    // Extract customer email across all supported gateways
    const rzpPayment = payload?.payload?.payment?.entity;
    const rzpPaymentLink = payload?.payload?.payment_link?.entity;
    const rzpSub = payload?.payload?.subscription?.entity;
    const dodoData = payload?.data?.attributes || payload?.data || {};

    const userEmail: string = (
      rzpPayment?.email ||
      rzpPayment?.notes?.email ||
      rzpPaymentLink?.customer?.email ||
      rzpSub?.notes?.email ||
      dodoData?.customer?.email ||
      dodoData?.customer_email ||
      dodoData?.user_email ||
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
      rzpPaymentLink?.description ||
        rzpPayment?.description ||
        rzpPayment?.notes?.plan ||
        dodoData?.product_name ||
        dodoData?.variant_name ||
        dodoData?.product_id ||
        dodoData?.metadata?.plan ||
        ""
    ).toLowerCase();

    // Check amount in paise/cents as backup for Razorpay (Team ~Rs 2499 / $29 vs Pro ~Rs 799 / $9)
    const rzpAmount = Number(rzpPayment?.amount || rzpPaymentLink?.amount || 0);

    let nextPlan: "free" | "pro" | "team" | null = null;

    if (
      eventType === "payment.captured" ||
      eventType === "payment_link.paid" ||
      eventType === "subscription.activated" ||
      eventType === "subscription.charged" ||
      eventType === "subscription.active" ||
      eventType === "subscription.renewed" ||
      eventType === "payment.succeeded" ||
      eventType === "order_created" ||
      eventType === "subscription_created" ||
      eventType === "subscription_updated"
    ) {
      const status = String(dodoData?.status || "active").toLowerCase();
      if (status === "expired" || status === "cancelled" || status === "failed") {
        nextPlan = "free";
      } else if (productLabel.includes("team") || rzpAmount >= 200000) {
        nextPlan = "team";
      } else {
        nextPlan = "pro";
      }
    } else if (
      eventType === "subscription.expired" ||
      eventType === "subscription.cancelled" ||
      eventType === "subscription.halted" ||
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
