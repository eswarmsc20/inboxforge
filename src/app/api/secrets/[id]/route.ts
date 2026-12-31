import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/secrets/[id]
 * - With `?peek=1`: checks existence & expiry WITHOUT burning the note (prevents link-preview bots from destroying secrets).
 * - Without `?peek=1`: atomically deletes the secret row from Supabase and returns the ciphertext ONCE.
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: "Invalid secret link." }, { status: 404 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Secret storage unavailable." },
      { status: 503 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Secret storage unavailable." },
      { status: 500 }
    );
  }

  const isPeek = req.nextUrl.searchParams.get("peek") === "1";

  if (isPeek) {
    const { data, error } = await admin
      .from("secret_notes")
      .select("id, expires_at")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "This secret has already been viewed and destroyed, or does not exist." },
        { status: 404 }
      );
    }

    if (new Date(data.expires_at).getTime() < Date.now()) {
      await admin.from("secret_notes").delete().eq("id", id);
      return NextResponse.json(
        { error: "This secret has expired and was permanently deleted." },
        { status: 404 }
      );
    }

    return NextResponse.json({ exists: true, expiresAt: data.expires_at });
  }

  // Atomic read-and-destroy
  const { data: deleted, error } = await admin
    .from("secret_notes")
    .delete()
    .eq("id", id)
    .select("ciphertext, iv, expires_at")
    .single();

  if (error || !deleted) {
    return NextResponse.json(
      { error: "This secret has already been viewed and permanently destroyed." },
      { status: 404 }
    );
  }

  if (new Date(deleted.expires_at).getTime() < Date.now()) {
    return NextResponse.json(
      { error: "This secret expired before it could be viewed and has been deleted." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    ciphertext: deleted.ciphertext,
    iv: deleted.iv,
    destroyed: true,
  });
}
