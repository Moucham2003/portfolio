"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/content/site";

// Email pill with a one-click copy button; falls back to mailto if the
// clipboard is unavailable.
export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="pill h-11 max-w-full py-1 pr-1 pl-4">
      <a href={`mailto:${profile.email}`} className="min-w-0 truncate text-sm font-medium hover:underline">
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#3d5bff] to-electric px-3.5 text-xs font-semibold text-white transition-transform active:scale-95"
      >
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
