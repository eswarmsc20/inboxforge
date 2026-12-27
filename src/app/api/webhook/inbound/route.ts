import { NextRequest, NextResponse } from "next/server";
import { extractOtp, ingestInboundEmail } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Inbound Email Webhook Endpoint
 * Supports BOTH:
 * 1. Private user inboxes (stored in `messages` table under RLS)
 * 2. Instant zero-login public temp addresses (`tgo-*@tempgo.app`, stored in `public_messages`)
 */
export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.WEBHOOK_SECRET;
    const isSimulated = req.headers.get("x-inboxforge-sim") === "true";

    if (webhookSecret && !isSimulated) {
      const provided = req.headers.get("x-inboxforge-secret");
      if (provided !== webhookSecret) {
        return NextResponse.json(
          { error: "Unauthorized webhook secret" },
          { status: 401 }
        );
      }
    }

    const body = await req.json();
    if (!body.to || !body.from) {
      return NextResponse.json(
        { error: "Fields 'to' and 'from' are required." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const message = ingestInboundEmail({
        to: String(body.to),
        from: String(body.from),
        fromName: body.fromName ? String(body.fromName) : undefined,
        subject: body.subject ? String(body.subject) : "(No Subject)",
        textBody: body.textBody ? String(body.textBody) : String(body.text || ""),
        htmlBody: body.htmlBody ? String(body.htmlBody) : undefined,
      });
      return NextResponse.json({ received: true, message }, { status: 201 });
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY is required for inbound webhooks." },
        { status: 500 }
      );
    }

    const toAddress = String(body.to).trim().toLowerCase();
    const subject = body.subject ? String(body.subject).trim() : "(No Subject)";
    const textBody = body.textBody ? String(body.textBody) : String(body.text || "");
    const fromAddress = String(body.from).trim();
    const fromName =
      body.fromName?.trim() || fromAddress.split("@")[0] || "Sender";
    const otpCode = extractOtp(`${subject} ${textBody}`);

    // 1. Check if this belongs to a registered private user inbox
    const { data: inbox } = await admin
      .from("inboxes")
      .select("id, address")
      .eq("address", toAddress)
      .single();

    if (inbox) {
      const { data: saved, error } = await admin
        .from("messages")
        .insert({
          inbox_id: inbox.id,
          to_address: inbox.address,
          from_address: fromAddress,
          from_name: fromName,
          subject,
          text_body: textBody,
          html_body: body.htmlBody ? String(body.htmlBody) : null,
          otp_code: otpCode,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ received: true, scope: "private", message: saved }, { status: 201 });
    }

    // 2. Otherwise, if it's a public instant temp address (`tgo-*@...`), save to `public_messages`
    if (toAddress.startsWith("tgo-")) {
      const { data: pubSaved, error: pubError } = await admin
        .from("public_messages")
        .insert({
          to_address: toAddress,
          from_address: fromAddress,
          from_name: fromName,
          subject,
          text_body: textBody,
          otp_code: otpCode,
        })
        .select()
        .single();

      if (pubError) {
        return NextResponse.json({ error: pubError.message }, { status: 400 });
      }
      return NextResponse.json({ received: true, scope: "public", message: pubSaved }, { status: 201 });
    }

    return NextResponse.json(
      { error: `No active inbox found for ${toAddress}` },
      { status: 404 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to ingest email";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
