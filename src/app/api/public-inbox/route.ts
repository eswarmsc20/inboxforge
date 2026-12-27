import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const DEFAULT_DOMAIN = process.env.INBOX_DOMAIN || "tempgo.app";

/**
 * Public Instant Temp Email API (Zero-Login Homepage Widget)
 * Only allows reading randomized `tgo-*` addresses (never exposes private user inboxes).
 */
export async function GET(req: NextRequest) {
  const address = (req.nextUrl.searchParams.get("address") || "")
    .trim()
    .toLowerCase();

  // Security guard: public API can ONLY inspect randomized tgo-* addresses
  if (!address || !address.startsWith("tgo-") || !address.endsWith(`@${DEFAULT_DOMAIN}`)) {
    return NextResponse.json(
      { error: "Invalid public temporary address." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ address, messages: [], domain: DEFAULT_DOMAIN });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ address, messages: [], domain: DEFAULT_DOMAIN });
  }

  // Only show messages from the last 2 hours for public disposable addresses
  const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();

  const { data, error } = await admin
    .from("public_messages")
    .select("*")
    .eq("to_address", address)
    .gte("received_at", twoHoursAgo)
    .order("received_at", { ascending: false })
    .limit(20);

  if (error) {
    // Gracefully return empty if public_messages table isn't created yet
    return NextResponse.json({
      address,
      messages: [],
      domain: DEFAULT_DOMAIN,
      setupNeeded: true,
    });
  }

  const messages = (data || []).map((m) => ({
    id: m.id,
    to: m.to_address,
    from: m.from_address,
    fromName: m.from_name,
    subject: m.subject,
    textBody: m.text_body,
    otpCode: m.otp_code,
    receivedAt: m.received_at,
  }));

  return NextResponse.json({ address, messages, domain: DEFAULT_DOMAIN });
}
