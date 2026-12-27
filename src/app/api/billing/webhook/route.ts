import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Lemon Squeezy Billing Webhook
 * Automatically upgrades/downgrades a user's `profiles.plan` in Supabase upon payment.
 *
 * Setup in Lemon Squeezy -> Settings -> Webhooks:
 * URL: https://tempgo.app/api/billing/webhook
 * Events: order_created, subscription_created, subscription_updated, subscription_expired
 * Env var: LEMONSQUEEZY_WEBHOOK_SECRET
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;

    if (secret) {
      const signature = req.headers.get("x-signature") || "";
      const hmac = crypto
        .createHmac("sha256", secret)
        .update(rawBody)
        .digest("hex");

      const sigBuf = Buffer.from(signature, "utf8");
      const hmacBuf = Buffer.from(hmac, "utf8");
      if (
        sigBuf.length !== hmacBuf.length ||
        !crypto.timingSafeEqual(sigBuf, hmacBuf)
      ) {
        return NextResponse.json(
          { error: "Invalid webhook signature" },
          { status: 401 }
        );
      }
    }

    const payload = JSON.parse(rawBody);
    const eventName: string = payload?.meta?.event_name || "";
    const attrs = payload?.data?.attributes || {};
    const userEmail: string = (
      attrs.user_email ||
      payload?.meta?.custom_data?.email ||
      ""
    )
      .trim()
      .toLowerCase();

    if (!userEmail) {
      return NextResponse.json(
        { error: "Missing user email in webhook payload" },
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

    const variantName = String(
      attrs.variant_name || attrs.product_name || ""
    ).toLowerCase();

    let nextPlan: "free" | "pro" | "team" | null = null;

    if (
      eventName === "order_created" ||
      eventName === "subscription_created" ||
      eventName === "subscription_updated"
    ) {
      const status = String(attrs.status || "active").toLowerCase();
      if (status === "expired" || status === "cancelled") {
        nextPlan = "free";
      } else if (variantName.includes("team")) {
        nextPlan = "team";
      } else {
        nextPlan = "pro";
      }
    } else if (eventName === "subscription_expired") {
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

    return NextResponse.json({ ok: true, event: eventName, plan: nextPlan });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
