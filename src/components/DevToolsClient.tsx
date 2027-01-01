"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  KeyRound,
  Braces,
  ShieldCheck,
  Binary,
  Copy,
  Check,
  RefreshCw,
  Flame,
  Mail,
  Webhook,
  ArrowLeft,
  ArrowLeftRight,
  Trash2,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

type ToolTab = "password" | "json" | "jwt" | "base64";

const SAMPLE_JSON = `{"event":"payment.succeeded","service":"tempgo","data":{"user":"dev@tempgo.app","plan":"pro_builder","amount":900,"currency":"USD","features":["unlimited_inboxes","rest_api","mcp_server"]}}`;

// Demo-only unsigned sample JWT (never a real secret)
const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMzQ1NiIsImVtYWlsIjoiZGV2QHRlbXBnby5hcHAiLCJwbGFuIjoicHJvX2J1aWxkZXIiLCJpYXQiOjE3OTg3MzYwMDAsImV4cCI6MTgzMDI3MjAwMH0.demo_signature_only_not_for_production";

function base64UrlToUtf8(segment: string): string {
  const padded = segment
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(segment.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function utf8ToBase64(input: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const encoded = btoa(binary);
  return urlSafe
    ? encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
    : encoded;
}

function randomFromAlphabet(alphabet: string, length: number): string {
  const out: string[] = [];
  const arr = new Uint32Array(length);
  window.crypto.getRandomValues(arr);
  for (let i = 0; i < length; i++) {
    out.push(alphabet[arr[i] % alphabet.length]);
  }
  return out.join("");
}

function bytesToHex(lengthBytes: number): string {
  const arr = new Uint8Array(lengthBytes);
  window.crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function formatEpoch(sec: unknown): string | null {
  if (typeof sec !== "number" || !Number.isFinite(sec)) return null;
  return new Date(sec * 1000).toLocaleString();
}

export default function DevToolsClient() {
  const router = useRouter();
  const [tab, setTab] = useState<ToolTab>("password");

  // --- Password / API Key Generator State ---
  const [genMode, setGenMode] = useState<"password" | "apikey">("password");
  const [pwLength, setPwLength] = useState<number>(20);
  const [useUpper, setUseUpper] = useState<boolean>(true);
  const [useLower, setUseLower] = useState<boolean>(true);
  const [useDigits, setUseDigits] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);
  const [apiPrefix, setApiPrefix] = useState<string>("sk_live_");
  const [apiBytes, setApiBytes] = useState<number>(24);
  const [generated, setGenerated] = useState<string>("");
  const [pwEntropy, setPwEntropy] = useState<number>(0);
  const [copiedPw, setCopiedPw] = useState<boolean>(false);

  // --- JSON Formatter State ---
  const [jsonInput, setJsonInput] = useState<string>(SAMPLE_JSON);
  const [jsonError, setJsonError] = useState<string>("");
  const [jsonStats, setJsonStats] = useState<string>("");
  const [copiedJson, setCopiedJson] = useState<boolean>(false);

  // --- JWT Decoder State ---
  const [jwtInput, setJwtInput] = useState<string>("");
  const [jwtHeader, setJwtHeader] = useState<string>("");
  const [jwtPayload, setJwtPayload] = useState<string>("");
  const [jwtSig, setJwtSig] = useState<string>("");
  const [jwtMeta, setJwtMeta] = useState<{
    iat: string | null;
    exp: string | null;
    expired: boolean | null;
  }>({ iat: null, exp: null, expired: null });
  const [jwtError, setJwtError] = useState<string>("");
  const [copiedJwt, setCopiedJwt] = useState<boolean>(false);

  // --- Base64 State ---
  const [b64Input, setB64Input] = useState<string>("");
  const [b64Output, setB64Output] = useState<string>("");
  const [b64UrlSafe, setB64UrlSafe] = useState<boolean>(false);
  const [b64Error, setB64Error] = useState<string>("");
  const [copiedB64, setCopiedB64] = useState<boolean>(false);

  // Sync tab from URL hash/query if provided (e.g. /tools?tab=jwt)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("tab");
    if (t === "password" || t === "json" || t === "jwt" || t === "base64") {
      setTab(t);
    }
  }, []);

  const generateSecret = useCallback(() => {
    if (typeof window === "undefined" || !window.crypto) return;
    if (genMode === "apikey") {
      const hex = bytesToHex(apiBytes);
      setGenerated(`${apiPrefix}${hex}`);
      setPwEntropy(apiBytes * 8);
      return;
    }

    let alphabet = "";
    if (useUpper) alphabet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower) alphabet += "abcdefghijklmnopqrstuvwxyz";
    if (useDigits) alphabet += "0123456789";
    if (useSymbols) alphabet += "!@#$%^&*()-_=+[]{}:;,.?";
    if (!alphabet) {
      alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
    }
    const result = randomFromAlphabet(alphabet, pwLength);
    setGenerated(result);
    setPwEntropy(Math.round(pwLength * Math.log2(alphabet.length)));
  }, [genMode, pwLength, useUpper, useLower, useDigits, useSymbols, apiPrefix, apiBytes]);

  useEffect(() => {
    generateSecret();
  }, [generateSecret]);

  const copyText = (val: string, setter: (v: boolean) => void) => {
    if (!val) return;
    navigator.clipboard.writeText(val);
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  const handleShareViaSecretNote = () => {
    if (!generated) return;
    try {
      window.sessionStorage.setItem("tempgo_prefill_secret", generated);
    } catch {
      // ignore storage errors
    }
    router.push("/secret");
  };

  // JSON Handlers
  const formatJson = (spaces: number | null) => {
    if (!jsonInput.trim()) {
      setJsonError("");
      setJsonStats("");
      return;
    }
    try {
      const parsed = JSON.parse(jsonInput);
      const out =
        spaces === null
          ? JSON.stringify(parsed)
          : JSON.stringify(parsed, null, spaces);
      setJsonInput(out);
      setJsonError("");
      const keysCount =
        parsed && typeof parsed === "object" ? Object.keys(parsed).length : 0;
      setJsonStats(
        `Valid JSON • ${out.length.toLocaleString()} bytes${
          keysCount > 0 ? ` • ${keysCount} top-level ${Array.isArray(parsed) ? "items" : "keys"}` : ""
        }`
      );
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : "Invalid JSON syntax.");
      setJsonStats("");
    }
  };

  // JWT live decode
  useEffect(() => {
    const trimmed = jwtInput.trim();
    if (!trimmed) {
      setJwtHeader("");
      setJwtPayload("");
      setJwtSig("");
      setJwtMeta({ iat: null, exp: null, expired: null });
      setJwtError("");
      return;
    }
    const parts = trimmed.split(".");
    if (parts.length !== 3) {
      setJwtError("A valid JWT has 3 dot-separated parts (header.payload.signature).");
      setJwtHeader("");
      setJwtPayload("");
      setJwtSig("");
      setJwtMeta({ iat: null, exp: null, expired: null });
      return;
    }
    try {
      const hObj = JSON.parse(base64UrlToUtf8(parts[0]));
      const pObj = JSON.parse(base64UrlToUtf8(parts[1]));
      setJwtHeader(JSON.stringify(hObj, null, 2));
      setJwtPayload(JSON.stringify(pObj, null, 2));
      setJwtSig(parts[2]);
      const expSec = typeof pObj.exp === "number" ? pObj.exp : null;
      setJwtMeta({
        iat: formatEpoch(pObj.iat),
        exp: formatEpoch(pObj.exp),
        expired: expSec !== null ? expSec * 1000 < Date.now() : null,
      });
      setJwtError("");
    } catch {
      setJwtError("Could not decode JWT header or payload. Check Base64URL encoding.");
      setJwtHeader("");
      setJwtPayload("");
      setJwtSig("");
    }
  }, [jwtInput]);

  // Base64 Handlers
  const handleEncodeB64 = () => {
    setB64Error("");
    try {
      setB64Output(utf8ToBase64(b64Input, b64UrlSafe));
    } catch {
      setB64Error("Failed to encode text as Base64.");
    }
  };

  const handleDecodeB64 = () => {
    setB64Error("");
    try {
      setB64Output(base64UrlToUtf8(b64Input.trim()));
    } catch {
      setB64Error("Invalid Base64 / Base64URL string.");
    }
  };

  const strengthLabel =
    pwEntropy >= 100
      ? { label: "Ultra Strong", color: "bg-emerald-500", text: "text-emerald-700" }
      : pwEntropy >= 72
      ? { label: "Strong", color: "bg-blue-500", text: "text-blue-700" }
      : pwEntropy >= 50
      ? { label: "Good", color: "bg-amber-500", text: "text-amber-700" }
      : { label: "Weak", color: "bg-rose-500", text: "text-rose-700" };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header matching TempGo Dark Slate theme */}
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
              href="/webhook"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-blue-300 sm:inline-flex"
            >
              <Webhook className="h-4 w-4" />
              Webhook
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

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Client-Side • Zero Data Sent to Server
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Free Developer &amp; Privacy Tools
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Fast, ad-free browser utilities for developers and privacy-conscious
            teams — generate strong passwords or API keys, format JSON, decode
            JWTs, and convert Base64 locally.
          </p>
        </div>

        {/* Tool Tabs */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            {[
              { id: "password" as ToolTab, label: "Password & API Key", icon: KeyRound },
              { id: "json" as ToolTab, label: "JSON Formatter", icon: Braces },
              { id: "jwt" as ToolTab, label: "JWT Decoder", icon: ShieldCheck },
              { id: "base64" as ToolTab, label: "Base64 Tool", icon: Binary },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-emerald-400" : "text-slate-500"}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool Panel */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* 1. PASSWORD & API KEY GENERATOR */}
          {tab === "password" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                  <button
                    onClick={() => setGenMode("password")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                      genMode === "password"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    Strong Password
                  </button>
                  <button
                    onClick={() => setGenMode("apikey")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                      genMode === "apikey"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    API Key / Secret Token
                  </button>
                </div>

                <span className={`text-xs font-bold ${strengthLabel.text}`}>
                  {strengthLabel.label} ({pwEntropy}-bit entropy)
                </span>
              </div>

              {/* Output Box */}
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="flex flex-1 items-center rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5">
                  <code className="flex-1 break-all font-mono text-sm font-semibold text-emerald-300 sm:text-base">
                    {generated || "Generating..."}
                  </code>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => copyText(generated, setCopiedPw)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    {copiedPw ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={generateSecret}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Regenerate
                  </button>
                </div>
              </div>

              {/* Entropy Bar */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full transition-all duration-300 ${strengthLabel.color}`}
                  style={{ width: `${Math.min(100, Math.round((pwEntropy / 128) * 100))}%` }}
                />
              </div>

              {/* Controls */}
              {genMode === "password" ? (
                <div className="grid gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>Length</span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-slate-900 shadow-sm">
                        {pwLength}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={64}
                      value={pwLength}
                      onChange={(e) => setPwLength(Number(e.target.value))}
                      className="mt-3 w-full accent-blue-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-slate-700">
                    {[
                      { label: "Uppercase (A-Z)", val: useUpper, set: setUseUpper },
                      { label: "Lowercase (a-z)", val: useLower, set: setUseLower },
                      { label: "Numbers (0-9)", val: useDigits, set: setUseDigits },
                      { label: "Symbols (!@#$)", val: useSymbols, set: setUseSymbols },
                    ].map((opt) => (
                      <label
                        key={opt.label}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
                      >
                        <input
                          type="checkbox"
                          checked={opt.val}
                          onChange={(e) => opt.set(e.target.checked)}
                          className="h-3.5 w-3.5 accent-blue-600"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Key Prefix
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["sk_live_", "tgo_", "whsec_", ""].map((p) => (
                        <button
                          key={p || "none"}
                          onClick={() => setApiPrefix(p)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                            apiPrefix === p
                              ? "border-blue-600 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          {p || "No prefix"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Entropy Size
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        { label: "128-bit (32 hex)", val: 16 },
                        { label: "192-bit (48 hex)", val: 24 },
                        { label: "256-bit (64 hex)", val: 32 },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => setApiBytes(opt.val)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            apiBytes === opt.val
                              ? "border-blue-600 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Killer Bridge to /secret */}
              <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5 text-xs text-emerald-900">
                  <Flame className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Need to send this {genMode === "apikey" ? "API key" : "password"} to a teammate safely? Encrypt it in a <strong>burn-after-reading</strong> one-time link.
                  </span>
                </div>
                <button
                  onClick={handleShareViaSecretNote}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
                >
                  <Flame className="h-3.5 w-3.5" />
                  Share via Secret Link
                </button>
              </div>
            </div>
          )}

          {/* 2. JSON FORMATTER & VALIDATOR */}
          {tab === "json" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => formatJson(2)}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    Format (2 spaces)
                  </button>
                  <button
                    onClick={() => formatJson(4)}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    4 spaces
                  </button>
                  <button
                    onClick={() => formatJson(null)}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Minify
                  </button>
                  <button
                    onClick={() => {
                      setJsonInput(SAMPLE_JSON);
                      setJsonError("");
                      setJsonStats("");
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Sample
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyText(jsonInput, setCopiedJson)}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    {copiedJson ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedJson ? "Copied!" : "Copy"}
                  </button>
                  <button
                    onClick={() => {
                      setJsonInput("");
                      setJsonError("");
                      setJsonStats("");
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
              </div>

              <textarea
                rows={12}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='Paste JSON here, e.g. {"hello":"world"}'
                className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300 outline-none focus:ring-2 focus:ring-blue-500"
              />

              {jsonError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{jsonError}</span>
                </div>
              )}
              {jsonStats && !jsonError && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{jsonStats}</span>
                </div>
              )}
            </div>
          )}

          {/* 3. JWT DECODER */}
          {tab === "jwt" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Encoded JWT Token (Decoded strictly in your browser)
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setJwtInput(SAMPLE_JWT)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Load Sample JWT
                  </button>
                  {jwtInput && (
                    <button
                      onClick={() => setJwtInput("")}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <textarea
                rows={4}
                value={jwtInput}
                onChange={(e) => setJwtInput(e.target.value)}
                placeholder="Paste your JWT (eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...) here"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 font-mono text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
              />

              {jwtError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{jwtError}</span>
                </div>
              )}

              {(jwtHeader || jwtPayload) && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Header
                    </h2>
                    <pre className="mt-2 max-h-64 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-xs text-sky-300">
                      {jwtHeader}
                    </pre>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Payload
                      </h2>
                      <button
                        onClick={() => copyText(jwtPayload, setCopiedJwt)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
                      >
                        {copiedJwt ? "Copied!" : "Copy JSON"}
                      </button>
                    </div>
                    <pre className="mt-2 max-h-64 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-xs text-emerald-300">
                      {jwtPayload}
                    </pre>
                  </div>
                </div>
              )}

              {(jwtMeta.iat || jwtMeta.exp) && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
                  {jwtMeta.iat && (
                    <span className="text-slate-600">
                      <strong>Issued:</strong> {jwtMeta.iat}
                    </span>
                  )}
                  {jwtMeta.exp && (
                    <span className="text-slate-600">
                      <strong>Expires:</strong> {jwtMeta.exp}
                    </span>
                  )}
                  {jwtMeta.expired !== null && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        jwtMeta.expired
                          ? "bg-rose-100 text-rose-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {jwtMeta.expired ? "EXPIRED" : "NOT EXPIRED"}
                    </span>
                  )}
                </div>
              )}

              {jwtSig && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-600">
                  <strong>Signature (Base64URL):</strong>{" "}
                  <code className="break-all font-mono text-slate-800">{jwtSig}</code>
                  <p className="mt-1 text-slate-500">
                    Note: This tool decodes JWT claims locally for inspection and does not verify cryptographic signatures.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 4. BASE64 ENCODER / DECODER */}
          {tab === "base64" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleEncodeB64}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    Encode to Base64
                  </button>
                  <button
                    onClick={handleDecodeB64}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    Decode from Base64
                  </button>
                  <button
                    onClick={() => {
                      const prevIn = b64Input;
                      setB64Input(b64Output);
                      setB64Output(prevIn);
                      setB64Error("");
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    Swap
                  </button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
                  <input
                    type="checkbox"
                    checked={b64UrlSafe}
                    onChange={(e) => setB64UrlSafe(e.target.checked)}
                    className="h-3.5 w-3.5 accent-blue-600"
                  />
                  URL-safe encoding
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Input
                  </label>
                  <textarea
                    rows={8}
                    value={b64Input}
                    onChange={(e) => setB64Input(e.target.value)}
                    placeholder="Enter plain text or Base64 string..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 font-mono text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Output
                    </label>
                    <button
                      onClick={() => copyText(b64Output, setCopiedB64)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
                    >
                      {copiedB64 ? "Copied!" : "Copy Output"}
                    </button>
                  </div>
                  <textarea
                    rows={8}
                    readOnly
                    value={b64Output}
                    placeholder="Result appears here..."
                    className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-900 p-3.5 font-mono text-xs text-emerald-300 outline-none"
                  />
                </div>
              </div>

              {b64Error && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{b64Error}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Helpful SEO / Cross-Link Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300"
          >
            <Mail className="h-5 w-5 text-emerald-600" />
            <h2 className="mt-2.5 text-sm font-bold text-slate-900">
              Instant Temp Email
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Receive verification OTPs without exposing your personal Gmail.
            </p>
          </Link>
          <Link
            href="/secret"
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300"
          >
            <Flame className="h-5 w-5 text-amber-600" />
            <h2 className="mt-2.5 text-sm font-bold text-slate-900">
              Secret Notes (AES-256)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Share passwords &amp; API keys via links that self-destruct after one read.
            </p>
          </Link>
          <Link
            href="/webhook"
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300"
          >
            <Webhook className="h-5 w-5 text-blue-600" />
            <h2 className="mt-2.5 text-sm font-bold text-slate-900">
              Webhook Inspector
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Capture Stripe, Razorpay, Dodo, or GitHub webhook payloads live.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
