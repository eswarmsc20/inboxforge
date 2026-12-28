"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Plus,
  Trash2,
  Copy,
  Check,
  RefreshCw,
  Send,
  Code2,
  Bot,
  CreditCard,
  ShieldCheck,
  Inbox as InboxIcon,
  KeyRound,
  Sparkles,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface InboxItem {
  id: string;
  alias: string;
  domain: string;
  address: string;
  label: string;
  createdAt: string;
  messageCount?: number;
  unreadCount?: number;
}

interface EmailMessage {
  id: string;
  inboxId: string;
  to: string;
  from: string;
  fromName: string;
  subject: string;
  textBody: string;
  otpCode: string | null;
  receivedAt: string;
  read: boolean;
}

type ActiveTab = "inboxes" | "api" | "mcp" | "billing";

function timeAgo(iso: string): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}

export default function DashboardClient() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("inboxes");
  const [domain, setDomain] = useState("tempgo.app");
  const [apiKey, setApiKey] = useState("");
  const [plan, setPlan] = useState("free");
  const [storageMode, setStorageMode] = useState<"local" | "supabase">("local");
  const [userEmail, setUserEmail] = useState("");
  const [inboxes, setInboxes] = useState<InboxItem[]>([]);
  const [selectedInboxId, setSelectedInboxId] = useState<string | null>(null);
  const [messages, setMessages] = useState<EmailMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<EmailMessage | null>(null);

  const [newAlias, setNewAlias] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [createError, setCreateError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [simulating, setSimulating] = useState(false);

  const selectedInbox = inboxes.find((i) => i.id === selectedInboxId) || null;

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const fetchInboxes = useCallback(async () => {
    const res = await fetch("/api/inboxes", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    setDomain(data.domain);
    setApiKey(data.apiKey);
    setPlan(data.plan);
    if (data.mode) setStorageMode(data.mode);
    if (data.userEmail) setUserEmail(data.userEmail);
    setInboxes(data.inboxes);
    if (!selectedInboxId && data.inboxes.length > 0) {
      setSelectedInboxId(data.inboxes[0].id);
    }
  }, [selectedInboxId]);

  const fetchMessages = useCallback(async (inboxId: string) => {
    const res = await fetch(`/api/inboxes/${inboxId}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    setMessages(data.messages);
  }, []);

  useEffect(() => {
    fetchInboxes();
  }, [fetchInboxes]);

  useEffect(() => {
    if (selectedInboxId) {
      fetchMessages(selectedInboxId);
    } else {
      setMessages([]);
      setSelectedMessage(null);
    }
  }, [selectedInboxId, fetchMessages]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchInboxes();
    if (selectedInboxId) await fetchMessages(selectedInboxId);
    setTimeout(() => setIsRefreshing(false), 350);
  };

  const handleCreateInbox = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError("");
    if (!newAlias.trim()) return;
    setIsCreating(true);
    try {
      const res = await fetch("/api/inboxes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ alias: newAlias.trim(), label: newLabel.trim() || "Private Inbox" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCreateError(data.error || "Could not create inbox");
      } else {
        setNewAlias("");
        setNewLabel("");
        await fetchInboxes();
        setSelectedInboxId(data.inbox.id);
      }
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteInbox = async (id: string) => {
    await fetch(`/api/inboxes/${id}`, { method: "DELETE" });
    if (selectedInboxId === id) {
      setSelectedInboxId(null);
      setSelectedMessage(null);
    }
    await fetchInboxes();
  };

  const handleSelectMessage = async (msg: EmailMessage) => {
    setSelectedMessage(msg);
    if (!msg.read && selectedInboxId) {
      await fetch(`/api/inboxes/${selectedInboxId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId: msg.id }),
      });
      await fetchInboxes();
      await fetchMessages(selectedInboxId);
    }
  };

  const handleSimulateEmail = async () => {
    if (!selectedInbox) return;
    setSimulating(true);
    const randomCode = String(Math.floor(100000 + Math.random() * 900000));
    const samples = [
      {
        from: "auth@staging-app.dev",
        fromName: "Staging App Auth",
        subject: `Your verification code is ${randomCode}`,
        textBody: `Hello!\n\nUse verification code ${randomCode} to verify your test account on Staging App.\n\nThis code expires in 10 minutes.`,
      },
      {
        from: "security@cloudbuilder.io",
        fromName: "CloudBuilder QA",
        subject: `Confirm login — OTP ${randomCode}`,
        textBody: `Hi Developer,\n\nYour one-time passcode is ${randomCode}.\n\nReceived via TempGo Webhook.`,
      },
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];

    try {
      await fetch("/api/webhook/inbound", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-inboxforge-sim": "true",
        },
        body: JSON.stringify({
          to: selectedInbox.address,
          ...pick,
        }),
      });
      await fetchInboxes();
      await fetchMessages(selectedInbox.id);
    } finally {
      setSimulating(false);
    }
  };

  const handleRotateKey = async () => {
    const res = await fetch("/api/inboxes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rotate_key" }),
    });
    if (res.ok) {
      const data = await res.json();
      setApiKey(data.apiKey);
    }
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    }
  };

  const cloudflareWorkerSnippet = `// Cloudflare Email Worker -> Forward inbound email to TempGo
export default {
  async email(message, env) {
    const rawText = await new Response(message.raw).text();
    await fetch("https://tempgo.app/api/webhook/inbound", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-inboxforge-secret": env.WEBHOOK_SECRET,
      },
      body: JSON.stringify({
        to: message.to,
        from: message.from,
        subject: message.headers.get("subject") || "(No Subject)",
        textBody: rawText.slice(0, 8000),
      }),
    });
  },
};`;

  const mcpConfigSnippet = `{
  "mcpServers": {
    "tempgo": {
      "url": "https://tempgo.app/api/mcp",
      "headers": {
        "Authorization": "Bearer ${apiKey || "YOUR_API_KEY"}"
      }
    }
  }
}`;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="TempGo Logo"
              className="h-8 w-auto object-contain"
            />
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900">
                TempGo
              </p>
              <p className="text-[11px] font-semibold tracking-wider text-slate-400">
                DASHBOARD
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>
          <button
            onClick={() => setActiveTab("inboxes")}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              activeTab === "inboxes"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <InboxIcon className="h-4 w-4" />
            Private Inboxes
            <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
              {inboxes.length}
            </span>
          </button>

          <p className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Developers
          </p>
          <button
            onClick={() => setActiveTab("api")}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              activeTab === "api"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Code2 className="h-4 w-4" />
            API &amp; Webhooks
          </button>
          <button
            onClick={() => setActiveTab("mcp")}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              activeTab === "mcp"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Bot className="h-4 w-4" />
            MCP Server
            <span className="ml-auto rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              LIVE
            </span>
          </button>

          <p className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Account
          </p>
          <button
            onClick={() => setActiveTab("billing")}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              activeTab === "billing"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Plan &amp; Billing
          </button>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Receive-Only Mode
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              All emails auto-delete after 7 days per Privacy Policy.
            </p>
            <div className="mt-2 flex gap-3 text-[11px] font-medium text-blue-600">
              <Link href="/legal/privacy" className="hover:underline">
                Privacy
              </Link>
              <Link href="/legal/acceptable-use" className="hover:underline">
                AUP
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-bold text-slate-900">
              {activeTab === "inboxes" && "Private Email Inboxes"}
              {activeTab === "api" && "Developer API & Inbound Webhook"}
              {activeTab === "mcp" && "MCP Server for AI Agents"}
              {activeTab === "billing" && "Plan & Billing"}
            </h1>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold uppercase text-slate-600">
              {plan} Plan
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                storageMode === "supabase"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {storageMode === "supabase" ? "Supabase Live" : "Local Demo Mode"}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {userEmail && storageMode === "supabase" && (
              <span className="hidden text-xs font-medium text-slate-500 sm:inline">
                {userEmail}
              </span>
            )}
            <button
              onClick={handleRefresh}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            {storageMode === "supabase" ? (
              <button
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Sign In
                <ExternalLink className="h-3 w-3" />
              </Link>
            )}
          </div>
        </header>

        {/* Mobile Tab Bar */}
        <div className="flex gap-1 border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {(["inboxes", "api", "mcp", "billing"] as ActiveTab[]).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                activeTab === t
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Body */}
        <main className="flex-1 p-6">
          {activeTab === "inboxes" && (
            <div className="mx-auto max-w-6xl space-y-6">
              {/* Create New Private Inbox Bar */}
              <form
                onSubmit={handleCreateInbox}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-600">
                      Claim a new private email address
                    </label>
                    <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                      <input
                        type="text"
                        value={newAlias}
                        onChange={(e) => setNewAlias(e.target.value)}
                        placeholder="e.g. qa-checkout"
                        className="w-full px-3.5 py-2.5 text-sm outline-none"
                      />
                      <span className="border-l border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-500">
                        @{domain}
                      </span>
                    </div>
                  </div>
                  <div className="lg:w-56">
                    <label className="block text-xs font-semibold text-slate-600">
                      Label (optional)
                    </label>
                    <input
                      type="text"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      placeholder="e.g. Staging Tests"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isCreating}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4" />
                    Create Inbox
                  </button>
                </div>
                {createError && (
                  <p className="mt-2 text-xs font-medium text-rose-600">
                    {createError}
                  </p>
                )}
              </form>

              {/* 3-Column Workspace: Inbox List | Messages | Reader */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Column 1: My Inboxes */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-4">
                  <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Active Inboxes ({inboxes.length})
                  </h2>
                  <div className="space-y-2">
                    {inboxes.map((inbox) => {
                      const active = inbox.id === selectedInboxId;
                      return (
                        <div
                          key={inbox.id}
                          onClick={() => {
                            setSelectedInboxId(inbox.id);
                            setSelectedMessage(null);
                          }}
                          className={`cursor-pointer rounded-xl border p-3.5 transition ${
                            active
                              ? "border-blue-500 bg-blue-50/50"
                              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate font-mono text-xs font-bold text-slate-900">
                                {inbox.address}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {inbox.label}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyText(inbox.address, inbox.id);
                                }}
                                title="Copy email address"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-blue-600"
                              >
                                {copiedId === inbox.id ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteInbox(inbox.id);
                                }}
                                title="Delete inbox"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                            <span>{inbox.messageCount || 0} messages</span>
                            {(inbox.unreadCount || 0) > 0 && (
                              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                {inbox.unreadCount} new
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    {inboxes.length === 0 && (
                      <p className="py-8 text-center text-sm text-slate-400">
                        No inboxes yet. Create your first private address above.
                      </p>
                    )}
                  </div>
                </div>

                {/* Column 2 & 3: Messages + Reader */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
                  {selectedInbox ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-bold text-slate-900">
                              {selectedInbox.address}
                            </span>
                            <button
                              onClick={() =>
                                copyText(selectedInbox.address, "header-addr")
                              }
                              className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-200"
                            >
                              {copiedId === "header-addr" ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Inbox ID:{" "}
                            <span className="font-mono">{selectedInbox.id}</span>
                          </p>
                        </div>

                        <button
                          onClick={handleSimulateEmail}
                          disabled={simulating}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {simulating
                            ? "Sending..."
                            : "Simulate Incoming OTP Email"}
                        </button>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            onClick={() => handleSelectMessage(msg)}
                            className={`cursor-pointer rounded-xl border p-4 transition ${
                              selectedMessage?.id === msg.id
                                ? "border-blue-500 bg-blue-50/40"
                                : !msg.read
                                ? "border-blue-200 bg-blue-50/20 hover:bg-slate-50"
                                : "border-slate-100 bg-slate-50/40 hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                {!msg.read && (
                                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                                )}
                                <span className="text-sm font-semibold text-slate-900">
                                  {msg.subject}
                                </span>
                              </div>
                              <span className="text-xs text-slate-400">
                                {timeAgo(msg.receivedAt)}
                              </span>
                            </div>

                            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs text-slate-500">
                                From: {msg.fromName} &lt;{msg.from}&gt;
                              </span>

                              {msg.otpCode && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    copyText(msg.otpCode!, msg.id);
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-100 px-2.5 py-1 font-mono text-xs font-bold text-blue-700 hover:bg-blue-200"
                                >
                                  <Sparkles className="h-3 w-3" />
                                  OTP: {msg.otpCode}
                                  {copiedId === msg.id ? (
                                    <Check className="h-3 w-3 text-emerald-600" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </button>
                              )}
                            </div>

                            {selectedMessage?.id === msg.id && (
                              <div className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                                {msg.textBody}
                              </div>
                            )}
                          </div>
                        ))}

                        {messages.length === 0 && (
                          <div className="py-14 text-center">
                            <Mail className="mx-auto h-10 w-10 text-slate-300" />
                            <p className="mt-3 text-sm font-medium text-slate-600">
                              Waiting for emails at {selectedInbox.address}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              Click &ldquo;Simulate Incoming OTP Email&rdquo;
                              above to test live reception right now.
                            </p>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="py-20 text-center text-sm text-slate-400">
                      Select an inbox on the left to inspect messages.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="mx-auto max-w-4xl space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <KeyRound className="h-5 w-5 text-blue-600" />
                    <h2 className="text-base font-bold text-slate-900">
                      Your Developer API Key
                    </h2>
                  </div>
                  <button
                    onClick={handleRotateKey}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Rotate Key
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <code className="truncate font-mono text-sm text-slate-800">
                    {apiKey || "Loading..."}
                  </code>
                  <button
                    onClick={() => copyText(apiKey, "api-key")}
                    className="ml-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                  >
                    {copiedId === "api-key" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-bold text-slate-900">
                  Cloudflare Email Routing Worker (Real Inbound Emails)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Deploy this free Cloudflare Worker on your custom domain to
                  deliver real incoming emails straight into TempGo:
                </p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                  {cloudflareWorkerSnippet}
                </pre>
              </div>
            </div>
          )}

          {activeTab === "mcp" && (
            <div className="mx-auto max-w-4xl space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <Bot className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Model Context Protocol (MCP) Server
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Give your AI agents (Claude, Cursor, Antigravity) autonomous
                  access to create testing inboxes and extract OTP codes using
                  our live JSON-RPC endpoint at{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    POST /api/mcp
                  </code>
                  .
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      name: "list_inboxes",
                      desc: "Returns all active inboxes & unread counts",
                    },
                    {
                      name: "create_inbox",
                      desc: "Provisions a new @tempgo.app alias",
                    },
                    {
                      name: "get_latest_otp",
                      desc: "Fetches the latest message & parsed OTP code",
                    },
                  ].map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <p className="font-mono text-xs font-bold text-blue-700">
                        {tool.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">{tool.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      MCP Client Configuration
                    </p>
                    <button
                      onClick={() => copyText(mcpConfigSnippet, "mcp-cfg")}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copiedId === "mcp-cfg" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy JSON
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    {mcpConfigSnippet}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Subscription &amp; Payment Integration Ready
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                You are currently on the <strong>{plan.toUpperCase()}</strong>{" "}
                plan. Choose Global USD (Cards / Apple Pay / Google Pay via{" "}
                <strong>Dodo Payments</strong>) or India UPI / INR (via{" "}
                <strong>Razorpay</strong>) for instant activation.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-blue-600 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">
                      Pro Builder — $9 / month
                    </p>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                      POPULAR
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Unlimited inboxes, 5,000 emails/mo, REST API + MCP Server.
                  </p>
                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => {
                        const base =
                          "https://checkout.dodopayments.com/buy/pdt_0Nv08VXttuXWmeqAw570U?quantity=1";
                        const url = userEmail
                          ? `${base}&email=${encodeURIComponent(userEmail)}`
                          : base;
                        window.open(url, "_blank");
                      }}
                      className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      🌍 Pay $9/mo (Global USD / Cards)
                    </button>
                    <button
                      onClick={() => {
                        const base = "https://rzp.io/rzp/8PUFnNNe";
                        const url = userEmail
                          ? `${base}?email=${encodeURIComponent(userEmail)}`
                          : base;
                        window.open(url, "_blank");
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                    >
                      🇮🇳 Pay ₹799/mo (India UPI / RuPay)
                    </button>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 p-5">
                  <p className="text-sm font-bold text-slate-900">
                    Team — $29 / month
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Custom domains, 50,000 emails/mo, team seats &amp; priority
                    SLA.
                  </p>
                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => {
                        const base =
                          "https://checkout.dodopayments.com/buy/pdt_0Nv08lwxYF2I9YxSN99AG?quantity=1";
                        const url = userEmail
                          ? `${base}&email=${encodeURIComponent(userEmail)}`
                          : base;
                        window.open(url, "_blank");
                      }}
                      className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      🌍 Pay $29/mo (Global USD / Cards)
                    </button>
                    <button
                      onClick={() => {
                        const base = "https://rzp.io/rzp/5uovEaX";
                        const url = userEmail
                          ? `${base}?email=${encodeURIComponent(userEmail)}`
                          : base;
                        window.open(url, "_blank");
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                    >
                      🇮🇳 Pay ₹2,499/mo (India UPI / RuPay)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
