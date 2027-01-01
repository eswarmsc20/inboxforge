"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Flame,
  Copy,
  Check,
  ShieldCheck,
  Clock,
  ArrowLeft,
  Plus,
  Webhook,
} from "lucide-react";

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export default function SecretCreatorClient() {
  const [text, setText] = useState("");
  const [ttlHours, setTtlHours] = useState<number>(24);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [copied, setCopied] = useState(false);

  // Securely accept pre-filled password/API key from /tools without sending it in the URL
  useEffect(() => {
    try {
      const prefill = window.sessionStorage.getItem("tempgo_prefill_secret");
      if (prefill) {
        setText(prefill);
        window.sessionStorage.removeItem("tempgo_prefill_secret");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Please enter a secret message, password, or API key.");
      return;
    }
    if (trimmed.length > 8000) {
      setError("Secret message must be under 8,000 characters.");
      return;
    }

    setLoading(true);
    try {
      // Zero-knowledge AES-256-GCM encryption directly in the browser
      const key = await window.crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"]
      );
      const rawKey = new Uint8Array(
        await window.crypto.subtle.exportKey("raw", key)
      );
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encoded = new TextEncoder().encode(trimmed);
      const encryptedBuf = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        encoded
      );

      const ciphertext = bytesToBase64Url(new Uint8Array(encryptedBuf));
      const ivStr = bytesToBase64Url(iv);
      const keyStr = bytesToBase64Url(rawKey);

      const res = await fetch("/api/secrets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext, iv: ivStr, ttlHours }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create secret note.");
        return;
      }

      const origin = window.location.origin;
      setShareUrl(`${origin}/secret/${data.id}#${keyStr}`);
      setExpiresAt(data.expiresAt);
      setText("");
    } catch {
      setError("Encryption failed. Please try in a modern browser.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-800 bg-[#111827] text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 font-bold">
            <img
              src="/logo.png"
              alt="TempGo Logo"
              className="h-8 w-auto object-contain"
            />
            <span>TempGo</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Temp Mail
            </Link>
            <Link
              href="/webhook"
              className="hidden items-center gap-1.5 text-slate-300 hover:text-blue-300 sm:inline-flex"
            >
              <Webhook className="h-4 w-4" />
              Webhook Tester
            </Link>
            <Link
              href="/tools"
              className="hidden items-center gap-1.5 text-slate-300 hover:text-indigo-300 sm:inline-flex"
            >
              Dev Tools
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
            <Flame className="h-3.5 w-3.5" />
            Zero-Knowledge • Burn After Reading
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Share Passwords &amp; Secrets Safely
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            Encrypted in your browser with AES-256-GCM before upload. The
            decryption key stays only inside your link and the note self-destructs
            the moment it is opened once.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {!shareUrl ? (
            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Secret Message / Password / API Key
                </label>
                <textarea
                  rows={6}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste your password, .env snippet, or private note here..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Auto-delete if unread after
                  </label>
                  <div className="mt-2 flex gap-2">
                    {[
                      { label: "1 Hour", val: 1 },
                      { label: "24 Hours", val: 24 },
                      { label: "7 Days", val: 168 },
                    ].map((opt) => (
                      <button
                        type="button"
                        key={opt.val}
                        onClick={() => setTtlHours(opt.val)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          ttlHours === opt.val
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                >
                  <Lock className="h-4 w-4" />
                  {loading ? "Encrypting..." : "Create One-Time Link"}
                </button>
              </div>

              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}
            </form>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="font-bold">✅ One-time secret link created!</p>
                <p className="mt-1 text-xs text-emerald-800">
                  Send this link to the recipient. Once opened and revealed, it
                  will be permanently destroyed from our servers.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-900 p-2 pl-4">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 bg-transparent font-mono text-xs text-emerald-300 outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Expires: {new Date(expiresAt).toLocaleString()}
                </span>
                <button
                  onClick={() => {
                    setShareUrl("");
                    setExpiresAt("");
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create Another Secret
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Lock,
              title: "Client-Side AES-256",
              desc: "Encrypted in your browser. Our servers never see your plaintext message.",
            },
            {
              icon: Flame,
              title: "True Burn-After-Reading",
              desc: "Deleted atomically the instant someone clicks Reveal Secret.",
            },
            {
              icon: ShieldCheck,
              title: "Bot-Safe Preview",
              desc: "WhatsApp, Slack, and X link previews won't accidentally destroy your note.",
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
