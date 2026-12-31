import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const ALLOWED_TTL_HOURS = new Set([1, 24, 168]); // 1h, 24h, 7d
const MAX_CIPHERTEXT_LEN = 20000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ciphertext = typeof body.ciphertext === "string" ? body.ciphertext.trim() : "";
    const iv = typeof body.iv === "string" ? body.iv.trim() : "";
    const ttlHours = Number(body.ttlHours || 24);

    if (!ciphertext || !iv) {
      return NextResponse.json(
        { error: "Encrypted payload and IV are required." },
        { status: 400 }
      );
    }

    if (ciphertext.length > MAX_CIPHERTEXT_LEN || iv.length > 200) {
      return NextResponse.json(
        { error: "Secret exceeds the maximum allowed size." },
        { status: 400 }
      );
    }

    const validHours = ALLOWED_TTL_HOURS.has(ttlHours) ? ttlHours : 24;
    const expiresAt = new Date(Date.now() + validHours * 60 * 60 * 1000).toISOString();

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase is not configured in this environment." },
        { status: 503 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Secret storage backend is unavailable." },
        { status: 500 }
      );
    }

    const { data, error } = await admin
      .from("secret_notes")
      .insert({
        ciphertext,
        iv,
        expires_at: expiresAt,
      })
      .select("id, expires_at")
      .single();

    if (error) {
      return NextResponse.json(
        {
          error:
            error.code === "42P01"
              ? "Please run supabase/secrets.sql in Supabase SQL Editor first."
              : error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { id: data.id, expiresAt: data.expires_at },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create secret note";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
