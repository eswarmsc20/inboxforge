"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  RefreshCw,
  Shuffle,
  Mail,
  Sparkles,
  Lock,
  ArrowRight,
  Clock,
  QrCode,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface PublicMessage {
  id: string;
  to: string;
  from: string;
  fromName: string;
  subject: string;
  textBody: string;
  otpCode: string | null;
  receivedAt: string;
}

const DOMAIN = "tempgo.app";
const STORAGE_KEY = "tempgo_public_address";

function generateRandomAddress(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `tgo-${suffix}@${DOMAIN}`;
}

function timeAgo(iso: string): string {
  const diffSec = Math.max(
    1,
    Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  );
  if (diffSec < 60) return `${diffSec}s ago`;
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  return `${Math.floor(min / 60)}h ago`;
}

export default function PublicTempMailBox() {
  const [address, setAddress] = useState<string>("");
  const [messages, setMessages] = useState<PublicMessage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showQr, setShowQr] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = (params.get("addr") || "").trim().toLowerCase();
    if (fromUrl && fromUrl.startsWith("tgo-") && fromUrl.endsWith(`@${DOMAIN}`)) {
      window.localStorage.setItem(STORAGE_KEY, fromUrl);
      setAddress(fromUrl);
      return;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved.startsWith("tgo-") && saved.endsWith(`@${DOMAIN}`)) {
      setAddress(saved);
    } else {
      const fresh = generateRandomAddress();
      window.localStorage.setItem(STORAGE_KEY, fresh);
      setAddress(fresh);
    }
  }, []);

  const fetchMessages = useCallback(async (addr: string) => {
    if (!addr) return;
    try {
      const res = await fetch(
        `/api/public-inbox?address=${encodeURIComponent(addr)}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const data = await res.json();
      setMessages(data.messages || []);
    } catch {
      // Ignore transient polling errors
    }
  }, []);

  useEffect(() => {
    if (!address) return;
    fetchMessages(address);
    const interval = setInterval(() => fetchMessages(address), 8000);
    return () => clearInterval(interval);
  }, [address, fetchMessages]);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  const handleManualRefresh = async () => {
    if (!address) return;
    setRefreshing(true);
    await fetchMessages(address);
    setTimeout(() => setRefreshing(false), 350);
  };

  const handleNewAddress = () => {
    const fresh = generateRandomAddress();
    window.localStorage.setItem(STORAGE_KEY, fresh);
    setAddress(fresh);
    setMessages([]);
    setSelectedId(null);
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Dark Premium Temp-Mail Address Box */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-2xl shadow-slate-900/20 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Live Instant Temp Email • No Sign-Up Required
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            Auto-deletes in 2 hours
          </span>
        </div>

        <p className="mt-5 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
          Your Temporary Email Address
        </p>

        {/* Address Bar */}
        <div className="mx-auto mt-3 flex max-w-xl items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/90 p-2 pl-5">
          <span className="flex-1 truncate font-mono text-base font-bold text-white sm:text-lg">
            {address || "Generating address..."}
          </span>
          <button
            type="button"
            onClick={() => setShowQr(true)}
            title="Open on mobile via QR code"
            className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-700/70 p-2.5 text-slate-200 transition hover:bg-slate-600 hover:text-white"
          >
            <QrCode className="h-4 w-4" />
          </button>
          <button
            onClick={() => address && handleCopy(address, "addr")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            {copied === "addr" ? (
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
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
          <button
            onClick={handleNewAddress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Change Address
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
          >
            <Lock className="h-3.5 w-3.5" />
            Claim Custom Name (yourname@tempgo.app)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Live Incoming Inbox Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between bg-slate-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <span>Live Inbox ({messages.length})</span>
          <span className="text-[11px] font-normal text-slate-400">
            Auto-checking every 8s
          </span>
        </div>

        {messages.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Mail className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-700">
              Your inbox is empty
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Send any verification email to{" "}
              <span className="font-mono font-semibold text-slate-700">
                {address}
              </span>{" "}
              — it will appear here in seconds.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() =>
                  setSelectedId(selectedId === msg.id ? null : msg.id)
                }
                className="cursor-pointer px-5 py-4 transition hover:bg-slate-50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {msg.subject}
                    </p>
                    <p className="text-xs text-slate-500">
                      From: {msg.fromName} &lt;{msg.from}&gt; •{" "}
                      {timeAgo(msg.receivedAt)}
                    </p>
                  </div>

                  {msg.otpCode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(msg.otpCode!, msg.id);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-100 px-3 py-1.5 font-mono text-xs font-bold text-blue-700 hover:bg-blue-200"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      OTP: {msg.otpCode}
                      {copied === msg.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {selectedId === msg.id && (
                  <div className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    {msg.textBody}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QR Code Modal — Scan to open the same live inbox on mobile */}
      {showQr && address && (
        <div
          onClick={() => setShowQr(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Scan to Open on Mobile
              </h3>
              <button
                onClick={() => setShowQr(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Scan this QR code with your phone camera to open the exact same
              live TempGo inbox.
            </p>
            <div className="mx-auto mt-5 inline-block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <QRCodeSVG
                value={`https://${DOMAIN}/?addr=${encodeURIComponent(address)}`}
                size={180}
                level="M"
              />
            </div>
            <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 font-mono text-xs font-semibold text-slate-700">
              {address}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
