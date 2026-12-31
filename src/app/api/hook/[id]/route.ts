import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const MAX_BODY_BYTES = 32_768; // 32 KB
const MAX_HEADERS = 40;
const MAX_HEADER_VAL = 500;
const MAX_EVENTS_PER_ENDPOINT = 50;

const BLOCKED_HEADERS = new Set([
  "cookie",
  "set-cookie",
  "x-vercel-oidc-token",
  "x-vercel-sc-headers",
  "x-vercel-proxy-signature",
  "x-vercel-proxy-signature-ts",
]);

function collectHeaders(req: NextRequest): Record<string, string> {
  const out: Record<string, string> = {};
  let count = 0;
  req.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (BLOCKED_HEADERS.has(lower) || count >= MAX_HEADERS) return;
    out[lower] = value.length > MAX_HEADER_VAL ? `${value.slice(0, MAX_HEADER_VAL)}…` : value;
    count += 1;
  });
  return out;
}

async function handleCapture(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid webhook endpoint ID." },
      { status: 404 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Webhook storage is not configured." },
      { status: 503 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { ok: false, error: "Webhook storage backend is unavailable." },
      { status: 500 }
    );
  }

  const method = req.method.toUpperCase();
  const contentType = req.headers.get("content-type")?.slice(0, 120) || null;
  const queryString = req.nextUrl.search ? req.nextUrl.search.slice(0, 1000) : null;
  const rawForwarded = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "";
  const sourceIp = rawForwarded.split(",")[0]?.trim().slice(0, 64) || null;
  const headers = collectHeaders(req);

  let body: string | null = null;
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    try {
      const text = await req.text();
      if (text) {
        body =
          text.length > MAX_BODY_BYTES
            ? `${text.slice(0, MAX_BODY_BYTES)}\n\n[Truncated at 32 KB]`
            : text;
      }
    } catch {
      body = null;
    }
  }

  const { data: inserted, error } = await admin
    .from("webhook_requests")
    .insert({
      endpoint_id: id,
      method,
      content_type: contentType,
      query_string: queryString,
      headers,
      body,
      source_ip: sourceIp,
    })
    .select("id, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error.code === "42P01"
            ? "Please run supabase/webhooks.sql in Supabase SQL Editor first."
            : error.message,
      },
      { status: 500 }
    );
  }

  // Best-effort cap: keep only the latest MAX_EVENTS_PER_ENDPOINT rows for this endpoint
  try {
    const { data: extra } = await admin
      .from("webhook_requests")
      .select("id")
      .eq("endpoint_id", id)
      .order("created_at", { ascending: false })
      .range(MAX_EVENTS_PER_ENDPOINT, MAX_EVENTS_PER_ENDPOINT + 20);

    if (extra && extra.length > 0) {
      await admin
        .from("webhook_requests")
        .delete()
        .in(
          "id",
          extra.map((r) => r.id)
        );
    }
  } catch {
    // Non-fatal cleanup
  }

  return NextResponse.json(
    {
      ok: true,
      captured: true,
      requestId: inserted.id,
      method,
      receivedAt: inserted.created_at,
    },
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD",
        "Access-Control-Allow-Headers": "*",
      },
    }
  );
}

export const GET = handleCapture;
export const POST = handleCapture;
export const PUT = handleCapture;
export const PATCH = handleCapture;
export const DELETE = handleCapture;
export const HEAD = handleCapture;

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD",
      "Access-Control-Allow-Headers": "*",
    },
  });
}
