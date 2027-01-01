"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Webhook,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  Send,
  RotateCw,
  Terminal,
  ShieldCheck,
  Clock,
  ArrowLeft,
  Flame,
  Mail,
  Wrench,
} from "lucide-react";

type CapturedRequest = {
  id: string;
  method: string;
  content_type: string | null;
  query_string: string | null;
  headers: Record<string, string>;
  body: string | null;
  source_ip: string | null;
  created_at: string;
};

const STORAGE_KEY = "tempgo_webhook_endpoint_id";

const METHOD_BADGE: Record<string, string> = {
  POST: "bg-emerald-100 text-emerald-800 border-emerald-200",
  GET: "bg-blue-100 text-blue-800 border-blue-200",
  PUT: "bg-amber-100 text-amber-800 border-amber-200",
  PATCH: "bg-purple-100 text-purple-800 border-purple-200",
  DELETE: "bg-rose-100 text-rose-800 border-rose-200",
  HEAD: "bg-slate-100 text-slate-700 border-slate-200",
};

function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function formatBody(raw: string | null): { text: string; isJson: boolean } {
  if (!raw) return { text: "", isJson: false };
  try {
    const parsed = JSON.parse(raw);
    return { text: JSON.stringify(parsed, null, 2), isJson: true };
  } catch {
    return { text: raw, isJson: false };
  }
}

export default function WebhookInspectorClient() {
  const [endpointId, setEndpointId] = useState<string>("");
  const [origin, setOrigin] = useState<string>("https://tempgo.app");
  const [requests, setRequests] = useState<CapturedRequest[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [sendingTest, setSendingTest] = useState<boolean>(false);
  const [clearing, setClearing] = useState<boolean>(false);
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);
  const [copiedBody, setCopiedBody] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const lastFetchedIdRef = useRef<string>("");

  useEffect(() => {
    setOrigin(window.location.origin);
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get("id");
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    let id = "";
    if (paramId && uuidRegex.test(paramId)) {
      id = paramId;
    } else {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && uuidRegex.test(saved)) {
        id = saved;
      } else {
        id = generateUuid();
      }
    }
    window.localStorage.setItem(STORAGE_KEY, id);
    setEndpointId(id);
  }, []);

  const hookUrl = endpointId ? `${origin}/api/hook/${endpointId}` : "";
  const curlCmd = hookUrl
    ? `curl -X POST "${hookUrl}" -H "Content-Type: application/json" -d '{"event":"payment.succeeded","amount":900,"currency":"USD"}'`
    : "";

  const fetchRequests = useCallback(
    async (idToFetch: string, showSpinner = false) => {
      if (!idToFetch) return;
      if (showSpinner) setLoading(true);
      try {
        const res = await fetch(`/api/wh/${idToFetch}`, { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to load captured webhooks.");
          return;
        }
        setError("");
        const list: CapturedRequest[] = data.requests || [];
        setRequests(list);
        if (list.length > 0 && lastFetchedIdRef.current !== idToFetch) {
          setSelectedId(list[0].id);
          lastFetchedIdRef.current = idToFetch;
        } else if (list.length > 0 && !selectedId) {
          setSelectedId(list[0].id);
        } else if (list.length === 0) {
          setSelectedId(null);
        }
      } catch {
        setError("Network error while checking webhook inbox.");
      } finally {
        if (showSpinner) setLoading(false);
      }
    },
    [selectedId]
  );

  useEffect(() => {
    if (!endpointId) return;
    fetchRequests(endpointId, true);
  }, [endpointId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!endpointId || !autoRefresh) return;
    const timer = setInterval(() => {
      fetchRequests(endpointId, false);
    }, 5000);
    return () => clearInterval(timer);
  }, [endpointId, autoRefresh, fetchRequests]);

  const handleNewEndpoint = () => {
    const newId = generateUuid();
    window.localStorage.setItem(STORAGE_KEY, newId);
    lastFetchedIdRef.current = "";
    setRequests([]);
    setSelectedId(null);
    setError("");
    setEndpointId(newId);
  };

  const handleCopy = (value: string, setter: (v: boolean) => void) => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  const handleSendTest = async () => {
    if (!hookUrl) return;
    setSendingTest(true);
    setError("");
    try {
      const payload = {
        event: "order.completed",
        source: "tempgo-webhook-tester",
        timestamp: new Date().toISOString(),
        data: {
          order_id: `ord_${Math.random().toString(36).slice(2, 10)}`,
          customer_email: "tester@tempgo.app",
          amount: 900,
          currency: "USD",
          plan: "pro_builder",
        },
      };
      const res = await fetch(`${hookUrl}?demo=1`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-TempGo-Event": "order.completed",
          "X-Webhook-Signature": `sha256=${Math.random().toString(16).slice(2, 18)}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send test webhook.");
        return;
      }
      await fetchRequests(endpointId, false);
      if (data.requestId) {
        setSelectedId(data.requestId);
      }
    } catch {
      setError("Failed to send test webhook request.");
    } finally {
      setSendingTest(false);
    }
  };

  const handleClearAll = async () => {
    if (!endpointId) return;
    setClearing(true);
    try {
      const res = await fetch(`/api/wh/${endpointId}`, { method: "DELETE" });
      if (res.ok) {
        setRequests([]);
        setSelectedId(null);
      }
    } finally {
      setClearing(false);
    }
  };

  const selected =
    requests.find((r) => r.id === selectedId) || requests[0] || null;
  const formattedBody = selected ? formatBody(selected.body) : { text: "", isJson: false };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header matching TempGo Dark Slate style */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#111827] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 font-bold">
            <img
              src="/logo.png"
              alt="TempGo Logo"
              className="h-8 w-auto object-contain"
            />
            <span>TempGo</span>
          </Link>

          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-white sm:inline-flex"
            >
              <Mail className="h-4 w-4" />
              Temp Mail
            </Link>
            <Link
              href="/secret"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-emerald-300 sm:inline-flex"
            >
              <Flame className="h-4 w-4" />
              Secret Notes
            </Link>
            <Link
              href="/tools"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-indigo-300 sm:inline-flex"
            >
              <Wrench className="h-4 w-4" />
              Dev Tools
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white sm:hidden"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Compact Title + Tool Switcher */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <Webhook className="h-3.5 w-3.5" />
              Developer Webhook Inspector • 24h Auto-Delete
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Test &amp; Inspect Webhooks Instantly
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Capture HTTP POST, GET, PUT, PATCH &amp; DELETE payloads from
              Stripe, Razorpay, GitHub, or Dodo Payments in real time.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </Link>
            <Link
              href="/secret"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <Flame className="h-3.5 w-3.5 text-emerald-600" />
              Secret
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
              <Webhook className="h-3.5 w-3.5 text-blue-400" />
              Webhook
            </span>
          </div>
        </div>

        {/* Unique Webhook Endpoint Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Unique Webhook URL
            </span>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
              />
              Auto-refresh (5s)
            </label>
          </div>

          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <div className="flex flex-1 items-center rounded-xl border border-slate-800 bg-[#0f172a] px-4 py-3">
              <code className="flex-1 truncate font-mono text-xs text-emerald-300 sm:text-sm">
                {hookUrl || "Generating unique URL..."}
              </code>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCopy(hookUrl, setCopiedUrl)}
                disabled={!hookUrl}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy URL
                  </>
                )}
              </button>
              <button
                onClick={handleSendTest}
                disabled={sendingTest || !hookUrl}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                {sendingTest ? "Sending..." : "Send Test Event"}
              </button>
              <button
                onClick={() => fetchRequests(endpointId, true)}
                disabled={loading || !endpointId}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                title="Refresh"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
              <button
                onClick={handleNewEndpoint}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                title="Generate New URL"
              >
                <RotateCw className="h-3.5 w-3.5" />
                New URL
              </button>
            </div>
          </div>

          {/* Copyable cURL snippet */}
          {curlCmd && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-slate-500" />
              <code className="flex-1 truncate font-mono text-[11px] text-slate-700">
                {curlCmd}
              </code>
              <button
                onClick={() => handleCopy(curlCmd, setCopiedCurl)}
                className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
              >
                {copiedCurl ? "Copied" : "Copy cURL"}
              </button>
            </div>
          )}

          {error && (
            <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}
        </div>

        {/* Main Split Inspector View */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Left: Incoming Request List */}
          <div className="rounded-2xl border border-slate-200 bg-white lg:col-span-4">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Requests ({requests.length})
              </span>
              {requests.length > 0 && (
                <button
                  onClick={handleClearAll}
                  disabled={clearing}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>

            {requests.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <Webhook className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  Waiting for webhooks...
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Click <strong>Send Test Event</strong> above or POST to your
                  URL from any app or cURL.
                </p>
              </div>
            ) : (
              <div className="max-h-[540px] divide-y divide-slate-100 overflow-y-auto">
                {requests.map((req) => {
                  const active = selected?.id === req.id;
                  const badge =
                    METHOD_BADGE[req.method] ||
                    "bg-slate-100 text-slate-700 border-slate-200";
                  return (
                    <button
                      key={req.id}
                      onClick={() => setSelectedId(req.id)}
                      className={`flex w-full items-start justify-between gap-2 px-4 py-3 text-left transition ${
                        active ? "bg-blue-50/70" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${badge}`}
                          >
                            {req.method}
                          </span>
                          <span className="truncate text-xs font-medium text-slate-800">
                            {req.query_string || "/"}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[11px] text-slate-500">
                          {req.content_type || "no content-type"}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] font-medium text-slate-400">
                        {new Date(req.created_at).toLocaleTimeString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Request Details */}
          <div className="rounded-2xl border border-slate-200 bg-white lg:col-span-8">
            {!selected ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center px-6 py-12 text-center">
                <p className="text-sm font-semibold text-slate-600">
                  No request selected
                </p>
                <p className="mt-1 max-w-sm text-xs text-slate-500">
                  Incoming webhook headers, query parameters, source IP, and
                  pretty-printed JSON payload will appear here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {/* Summary Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${
                        METHOD_BADGE[selected.method] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {selected.method}
                    </span>
                    <span className="font-mono text-xs text-slate-700">
                      {selected.query_string || "/"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    {selected.source_ip && <span>IP: {selected.source_ip}</span>}
                    <span>
                      {new Date(selected.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Payload Body {formattedBody.isJson ? "(JSON)" : "(Raw)"}
                    </h2>
                    {formattedBody.text && (
                      <button
                        onClick={() =>
                          handleCopy(formattedBody.text, setCopiedBody)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {copiedBody ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy Body
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  {formattedBody.text ? (
                    <pre className="mt-2.5 max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300">
                      {formattedBody.text}
                    </pre>
                  ) : (
                    <p className="mt-2 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                      (Empty request body)
                    </p>
                  )}
                </div>

                {/* Headers */}
                <div className="p-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Headers ({Object.keys(selected.headers || {}).length})
                  </h2>
                  <div className="mt-2.5 max-h-72 overflow-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <tbody className="divide-y divide-slate-100">
                        {Object.entries(selected.headers || {}).map(([k, v]) => (
                          <tr key={k} className="hover:bg-slate-50">
                            <td className="w-48 break-all px-3 py-2 font-mono font-semibold text-slate-700">
                              {k}
                            </td>
                            <td className="break-all px-3 py-2 font-mono text-slate-600">
                              {v}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Info Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Webhook,
              title: "All HTTP Methods",
              desc: "Captures POST, GET, PUT, PATCH, DELETE, and HEAD with full query string and CORS support.",
            },
            {
              icon: ShieldCheck,
              title: "Cookie-Safe Filtering",
              desc: "Sensitive browser cookie and internal proxy tokens are stripped automatically before storage.",
            },
            {
              icon: Clock,
              title: "24-Hour Auto-Delete",
              desc: "Captured payloads are capped at 32 KB, latest 50 per URL, and auto-purged after 24 hours.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <item.icon className="h-4 w-4 text-blue-600" />
              <h2 className="mt-2 text-xs font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
