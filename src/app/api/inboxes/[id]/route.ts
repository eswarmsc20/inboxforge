import { NextRequest, NextResponse } from "next/server";
import { deleteInbox, getInboxMessages, markMessageRead } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!isSupabaseConfigured()) {
    const messages = getInboxMessages(id);
    return NextResponse.json({ inboxId: id, messages });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("inbox_id", id)
    .order("received_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const messages = (data || []).map((m) => ({
    id: m.id,
    inboxId: m.inbox_id,
    to: m.to_address,
    from: m.from_address,
    fromName: m.from_name,
    subject: m.subject,
    textBody: m.text_body,
    htmlBody: m.html_body,
    otpCode: m.otp_code,
    receivedAt: m.received_at,
    read: m.read,
  }));

  return NextResponse.json({ inboxId: id, messages });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    if (typeof body.messageId !== "string") {
      return NextResponse.json({ error: "messageId required" }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      markMessageRead(body.messageId);
      return NextResponse.json({ ok: true });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
    }
    await supabase
      .from("messages")
      .update({ read: true })
      .eq("id", body.messageId);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!isSupabaseConfigured()) {
    const deleted = deleteInbox(id);
    if (!deleted) {
      return NextResponse.json({ error: "Inbox not found" }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
  }
  const { error } = await supabase.from("inboxes").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ deleted: true, id });
}
