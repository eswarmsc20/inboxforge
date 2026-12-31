"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Lock, Copy, Check, AlertTriangle, ArrowLeft } from "lucide-react";

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export default function SecretViewerClient({ id }: { id: string }) {
  const [status, setStatus] = useState<
    "checking" | "ready" | "revealing" | "revealed" | "error"
  >("checking");
  const [secretText, setSecretText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    async function peek() {
      const hash = window.location.hash.replace(/^#/, "").trim();
      if (!hash) {
        if (active) {
          setErrorMsg(
            "Missing decryption key in the URL. Make sure you copied the complete link including the # part."
          );
          setStatus("error");
        }
        return;
      }

      try {
        const res = await fetch(`/api/secrets/${id}?peek=1`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok) {
          if (active) {
            setErrorMsg(
              data.error ||
                "This secret has already been viewed and destroyed, or has expired."
            );
            setStatus("error");
          }
          return;
        }
        if (active) setStatus("ready");
      } catch {
        if (active) {
          setErrorMsg("Unable to verify this secret link right now.");
          setStatus("error");
        }
      }
    }
    peek();
    return () => {
      active = false;
    };
  }, [id]);

  const handleReveal = async () => {
    setStatus("revealing");
    const hash = window.location.hash.replace(/^#/, "").trim();
    try {
      const res = await fetch(`/api/secrets/${id}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "This secret has already been viewed and destroyed."
        );
        setStatus("error");
        return;
      }

      const keyBytes = base64UrlToBytes(hash);
      const ivBytes = base64UrlToBytes(data.iv);
      const cipherBytes = base64UrlToBytes(data.ciphertext);

      const key = await window.crypto.subtle.importKey(
        "raw",
        keyBytes.buffer as ArrayBuffer,
        "AES-GCM",
        false,
        ["decrypt"]
      );
      const plainBuf = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: ivBytes.buffer as ArrayBuffer },
        key,
        cipherBytes.buffer as ArrayBuffer
      );

      setSecretText(new TextDecoder().decode(plainBuf));
      setStatus("revealed");
    } catch {
      setErrorMsg(
        "Could not decrypt this secret. The link may be corrupted or incomplete."
      );
      setStatus("error");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(secretText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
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
          <Link
            href="/secret"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            New Secret Note
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          {status === "checking" && (
            <p className="py-6 text-sm text-slate-500">
              Checking secret status...
            </p>
          )}

          {status === "ready" && (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Flame className="h-6 w-6" />
              </div>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">
                You Received a One-Time Secret
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Clicking the button below will decrypt this note in your browser
                and <strong>permanently delete it</strong> from our servers.
              </p>
              <button
                onClick={handleReveal}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-400"
              >
                <Lock className="h-4 w-4" />
                Reveal Secret (Destroy Forever)
              </button>
            </>
          )}

          {status === "revealing" && (
            <p className="py-6 text-sm text-slate-500">
              Decrypting and destroying server copy...
            </p>
          )}

          {status === "revealed" && (
            <div className="text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">
                  <Flame className="h-3.5 w-3.5" />
                  Destroyed from server — copy it now!
                </span>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Secret
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-sm text-emerald-300">
                {secretText}
              </pre>
              <div className="mt-6 text-center">
                <Link
                  href="/secret"
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Create your own burn-after-reading secret →
                </Link>
              </div>
            </div>
          )}

          {status === "error" && (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h1 className="mt-4 text-xl font-bold text-slate-900">
                Secret Not Available
              </h1>
              <p className="mt-2 text-sm text-slate-600">{errorMsg}</p>
              <Link
                href="/secret"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                Create a New Secret Note
              </Link>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
