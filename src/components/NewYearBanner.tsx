"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";

const STORAGE_KEY = "tempgo_ny2027_dismissed";
const EXPIRES_AT = new Date("2027-01-07T23:59:59Z").getTime();

export default function NewYearBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (Date.now() > EXPIRES_AT) return;
    const dismissed = window.localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleDismiss = () => {
    window.localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 px-4 py-2.5 text-center text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 pr-8 text-xs font-medium sm:text-sm">
        <Sparkles className="h-4 w-4 shrink-0 text-amber-200" />
        <span>
          <strong>Happy New Year 2027!</strong> Wishing you clean inboxes, zero
          spam &amp; smooth launches.
        </span>
        <Link
          href="/dashboard"
          className="ml-1 hidden rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold text-white transition hover:bg-white/30 sm:inline-block"
        >
          Free Private Inboxes →
        </Link>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss New Year banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
