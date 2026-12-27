import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  createInbox,
  listInboxesWithCounts,
  rotateApiKey,
  validateAlias,
} from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const DEFAULT_DOMAIN = process.env.INBOX_DOMAIN || "tempgo.app";
const FREE_PLAN_MAX_INBOXES = 3;

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ...listInboxesWithCounts(),
      mode: "local",
      userEmail: "demo@local",
    });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data: profile }, { data: inboxesData }, { data: msgsData }] =
    await Promise.all([
      supabase.from("profiles").select("api_key, plan").eq("id", user.id).single(),
      supabase
        .from("inboxes")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase.from("messages").select("id, inbox_id, read"),
    ]);

  const inboxes = (inboxesData || []).map((inb) => {
    const msgs = (msgsData || []).filter((m) => m.inbox_id === inb.id);
    return {
      id: inb.id,
      alias: inb.alias,
      domain: inb.domain,
      address: inb.address,
      label: inb.label,
      createdAt: inb.created_at,
      messageCount: msgs.length,
      unreadCount: msgs.filter((m) => !m.read).length,
    };
  });

  return NextResponse.json({
    mode: "supabase",
    userEmail: user.email || "",
    domain: DEFAULT_DOMAIN,
    apiKey: profile?.api_key || "",
    plan: profile?.plan || "free",
    inboxes,
    totalMessages: (msgsData || []).length,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!isSupabaseConfigured()) {
      if (body.action === "rotate_key") {
        const apiKey = rotateApiKey();
        return NextResponse.json({ apiKey });
      }
      const alias = typeof body.alias === "string" ? body.alias : "";
      const label = typeof body.label === "string" ? body.label : undefined;
      const inbox = createInbox(alias, label);
      return NextResponse.json({ inbox }, { status: 201 });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase unavailable" }, { status: 500 });
    }
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (body.action === "rotate_key") {
      const newKey = "if_live_" + crypto.randomBytes(18).toString("hex");
      const { error } = await supabase
        .from("profiles")
        .update({ api_key: newKey })
        .eq("id", user.id);
      if (error) throw new Error(error.message);
      return NextResponse.json({ apiKey: newKey });
    }

    const alias = String(body.alias || "").trim().toLowerCase();
    const check = validateAlias(alias);
    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }

    // Enforce Starter (free) plan 3-inbox limit
    const [{ data: profile }, { count: existingCount }] = await Promise.all([
      supabase.from("profiles").select("plan").eq("id", user.id).single(),
      supabase
        .from("inboxes")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
    ]);
    const currentPlan = profile?.plan || "free";
    if (currentPlan === "free" && (existingCount || 0) >= FREE_PLAN_MAX_INBOXES) {
      return NextResponse.json(
        {
          error: `Starter plan allows up to ${FREE_PLAN_MAX_INBOXES} active private inboxes. Delete an existing inbox or upgrade to Pro ($9/mo) for unlimited inboxes.`,
        },
        { status: 403 }
      );
    }

    const address = `${alias}@${DEFAULT_DOMAIN}`;
    const label = String(body.label || "Private Inbox").trim();

    const { data, error } = await supabase
      .from("inboxes")
      .insert({
        user_id: user.id,
        alias,
        domain: DEFAULT_DOMAIN,
        address,
        label,
      })
      .select()
      .single();

    if (error) {
      const msg = error.code === "23505"
        ? `Inbox "${address}" is already taken.`
        : error.message;
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    return NextResponse.json(
      {
        inbox: {
          id: data.id,
          alias: data.alias,
          domain: data.domain,
          address: data.address,
          label: data.label,
          createdAt: data.created_at,
          messageCount: 0,
          unreadCount: 0,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create inbox";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
