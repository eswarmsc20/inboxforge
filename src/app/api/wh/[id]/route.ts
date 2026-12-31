import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: "Invalid webhook endpoint ID." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in this environment." },
      { status: 503 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Webhook storage backend is unavailable." },
      { status: 500 }
    );
  }

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await admin
    .from("webhook_requests")
    .select("id, method, content_type, query_string, headers, body, source_ip, created_at")
    .eq("endpoint_id", id)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json(
      {
        error:
          error.code === "42P01"
            ? "Please run supabase/webhooks.sql in Supabase SQL Editor first."
            : error.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ requests: data || [] });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: "Invalid webhook endpoint ID." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in this environment." },
      { status: 503 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Webhook storage backend is unavailable." },
      { status: 500 }
    );
  }

  const { error } = await admin
    .from("webhook_requests")
    .delete()
    .eq("endpoint_id", id);

  if (error) {
    return NextResponse.json(
      {
        error:
          error.code === "42P01"
            ? "Please run supabase/webhooks.sql in Supabase SQL Editor first."
            : error.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ cleared: true });
}
