"use client";

import { useState } from "react";

const SLOTS = {
  input: ["screenshot", "foto kamera", "galeri HP"],
  pdf: ["PDF mutasi", "PDF ber-password", "e-statement"],
  privacy: ["100% offline", "tanpa cloud", "tanpa akun"],
  vibe: ["tanpa ribet", "tanpa nyatet manual", "tetap privat"],
} as const;

export function HeroHeadline() {
  const [idx, setIdx] = useState({ input: 0, pdf: 0, privacy: 0, vibe: 0 });

  function cycle(key: keyof typeof SLOTS) {
    setIdx((prev) => ({
      ...prev,
      [key]: (prev[key] + 1) % SLOTS[key].length,
    }));
  }

  return (
    <div className="text-center">
      <h1 className="hero-stagger hero-stagger-2 mx-auto max-w-4xl text-[36px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.18] text-[var(--ink)]">
        Catat mutasi dari{" "}
        <button
          type="button"
          onClick={() => cycle("input")}
          className="hl-pill hl-pill-btn cursor-pointer bg-[var(--hl-blue)] text-[var(--hl-blue-ink)] -rotate-1"
          title="Ketuk untuk ganti frasa"
        >
          {SLOTS.input[idx.input]}
        </button>{" "}
        &amp;{" "}
        <button
          type="button"
          onClick={() => cycle("pdf")}
          className="hl-pill hl-pill-btn cursor-pointer bg-[var(--hl-yellow)] text-[var(--hl-yellow-ink)] rotate-1"
          title="Ketuk untuk ganti frasa"
        >
          {SLOTS.pdf[idx.pdf]}
        </button>
        <br className="hidden sm:inline" /> secara{" "}
        <button
          type="button"
          onClick={() => cycle("privacy")}
          className="hl-pill hl-pill-btn cursor-pointer bg-[var(--hl-mint)] text-[var(--hl-mint-ink)] -rotate-1"
          title="Ketuk untuk ganti frasa"
        >
          {SLOTS.privacy[idx.privacy]}
        </button>{" "}
        <button
          type="button"
          onClick={() => cycle("vibe")}
          className="hl-pill hl-pill-btn cursor-pointer bg-[var(--hl-coral)] text-[var(--hl-coral-ink)] rotate-1"
          title="Ketuk untuk ganti frasa"
        >
          {SLOTS.vibe[idx.vibe]}
        </button>
        .
      </h1>

      <p className="hero-stagger hero-stagger-3 font-hand mt-4 text-[14px] sm:text-[15px] text-[var(--hl-blue-text)]">
        Ketuk teks berwarna buat ganti frasa ↗
      </p>
    </div>
  );
}
