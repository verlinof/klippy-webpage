"use client";

import { useState } from "react";
import { IconCheck } from "./icons";

interface CopyBadgeProps {
  value: string;
}

export function CopyBadge({ value }: CopyBadgeProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg)] border-2 border-[var(--brutal-black)] px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <code className="truncate font-mono text-[13px] font-medium text-[var(--ink)] tabular">
        {value}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="pressable shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--line-strong)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] cursor-pointer"
      >
        {copied ? (
          <>
            <IconCheck size={12} className="text-[var(--hl-mint)]" />
            <span className="text-[var(--hl-mint)]">Tersalin</span>
          </>
        ) : (
          <span>Salin</span>
        )}
      </button>
    </div>
  );
}
