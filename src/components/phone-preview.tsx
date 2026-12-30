"use client";

import { useState } from "react";
import { KlippyLogo } from "./klippy-logo";
import {
  IconCheck,
  IconEye,
  IconEyeOff,
  IconFilePdf,
  IconHome,
  IconList,
  IconPlus,
  IconScale,
  IconWallet,
} from "./icons";

type PreviewTab = "beranda" | "review" | "riwayat";
type HistoryFilter = "semua" | "keluar" | "masuk";

const TABS: { id: PreviewTab; label: string; clip: string; badgeBg: string; badgeInk: string }[] = [
  {
    id: "beranda",
    label: "Beranda",
    clip: "inset(0 66.66% 0 0%)",
    badgeBg: "var(--hl-blue)",
    badgeInk: "var(--hl-blue-ink)",
  },
  {
    id: "review",
    label: "Review PDF",
    clip: "inset(0 33.33% 0 33.33%)",
    badgeBg: "var(--hl-yellow)",
    badgeInk: "var(--hl-yellow-ink)",
  },
  {
    id: "riwayat",
    label: "Riwayat",
    clip: "inset(0 0% 0 66.66%)",
    badgeBg: "var(--hl-mint)",
    badgeInk: "var(--hl-mint-ink)",
  },
];

const HOME_TXS = [
  {
    title: "Warteg Bahari",
    meta: "Makanan · BNI / wondr",
    amount: "-Rp24.000",
    time: "12:18",
    kind: "out" as const,
  },
  {
    title: "GoFood · Kopi Kenangan",
    meta: "Makanan · GoPay",
    amount: "-Rp32.500",
    time: "09:42",
    kind: "out" as const,
  },
  {
    title: "Gaji Bulanan",
    meta: "Gaji · Mandiri / Livin'",
    amount: "+Rp9.500.000",
    time: "Kemarin",
    kind: "in" as const,
  },
];

const PDF_ROWS = [
  {
    title: "Transfer QRIS · Warteg Bahari",
    meta: "14/12 · 12:18 · Makanan",
    amount: "-Rp24.000",
    kind: "out" as const,
    status: "duplicate" as const,
  },
  {
    title: "Transfer QRIS · Warteg Bahari",
    meta: "14/12 · 18:45 · Makanan",
    amount: "-Rp26.000",
    kind: "out" as const,
    status: "new" as const,
  },
  {
    title: "Token Listrik PLN",
    meta: "13/12 · 20:11 · Tagihan",
    amount: "-Rp102.500",
    kind: "out" as const,
    status: "new" as const,
  },
  {
    title: "Cashback Promo",
    meta: "12/12 · 11:04 · Refund",
    amount: "+Rp15.000",
    kind: "in" as const,
    status: "new" as const,
  },
];

const HISTORY_TXS = [
  {
    title: "Warteg Bahari",
    meta: "14 Des · Makanan",
    wallet: "BNI / wondr",
    amount: "-Rp24.000",
    kind: "out" as const,
  },
  {
    title: "Gaji Bulanan",
    meta: "13 Des · Gaji",
    wallet: "Mandiri / Livin'",
    amount: "+Rp9.500.000",
    kind: "in" as const,
  },
  {
    title: "Indomaret Point",
    meta: "12 Des · Belanja",
    wallet: "GoPay",
    amount: "-Rp48.500",
    kind: "out" as const,
  },
  {
    title: "Cashback Promo",
    meta: "12 Des · Refund",
    wallet: "BNI / wondr",
    amount: "+Rp15.000",
    kind: "in" as const,
  },
  {
    title: "Token Listrik PLN",
    meta: "11 Des · Tagihan",
    wallet: "BNI / wondr",
    amount: "-Rp102.500",
    kind: "out" as const,
  },
];

const TAB_NOTES: Record<PreviewTab, { badge: string; heading: string; copy: string; color: string }> = {
  beranda: {
    badge: "TAB 01 · BERANDA",
    heading: "Saldo rapi, dan bisa disembunyikan.",
    copy: "Lihat total uangmu dalam sekali lirik. Lagi di tempat umum? Ketuk ikon mata di dalam layar untuk menyembunyikan angkanya.",
    color: "var(--hl-blue-text)",
  },
  review: {
    badge: "TAB 02 · CEK DULU",
    heading: "Transaksi tidak pernah asal masuk.",
    copy: "Begitu PDF mutasi dibuka, kamu bisa mengecek nominal, kategori, dan saldo apakah sudah pas — baru klik simpan ke dompet pilihanmu.",
    color: "var(--hl-yellow-text)",
  },
  riwayat: {
    badge: "TAB 03 · RIWAYAT",
    heading: "Cari pengeluaran lama tanpa ribet.",
    copy: "Mau tahu minggu lalu habis berapa untuk makan atau belanja? Saring cepat berdasarkan bulan, dompet, atau jenis transaksi tanpa internet.",
    color: "var(--hl-mint-text)",
  },
};

export function PhonePreview() {
  const [tab, setTab] = useState<PreviewTab>("beranda");
  const [hideBalance, setHideBalance] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>("semua");

  const activeTabObj = TABS.find((t) => t.id === tab) ?? TABS[0];
  const note = TAB_NOTES[tab];

  const filteredHistory = HISTORY_TXS.filter((tx) => {
    if (historyFilter === "keluar") return tx.kind === "out";
    if (historyFilter === "masuk") return tx.kind === "in";
    return true;
  });

  return (
    <div className="dot-grid glint-blue rounded-[28px] border-2 border-[var(--line-strong)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10 shadow-[6px_6px_0_rgba(0,0,0,0.6)]">
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* Left explanatory column */}
        <div className="space-y-6 order-2 lg:order-1">
          <div>
            <p className="font-hand text-[15px] mb-2" style={{ color: note.color }}>
              intip aplikasinya ↘
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--ink)]">
              Coba langsung{" "}
              <span className="hl-pill bg-[var(--hl-yellow)] text-[var(--hl-yellow-ink)] -rotate-1">
                layar Klippy
              </span>
              .
            </h2>
          </div>

          {/* Segmented switcher using Emil Kowalski clip-path tab recipe */}
          <div
            className="relative grid grid-cols-3 rounded-xl bg-[var(--bg)] border-2 border-[var(--brutal-black)] p-1 shadow-[3px_3px_0_var(--brutal-black)]"
            role="tablist"
            aria-label="Preview layar Klippy"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className="pressable relative z-10 rounded-lg py-2 text-xs font-semibold text-[var(--ink-muted)] cursor-pointer select-none"
              >
                {t.label}
              </button>
            ))}

            <div
              aria-hidden="true"
              className="tab-active-layer pointer-events-none absolute inset-1 z-20 grid grid-cols-3"
              style={{ clipPath: activeTabObj.clip }}
            >
              {TABS.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-center rounded-lg text-xs font-bold border border-[var(--brutal-black)] text-white"
                  style={{
                    backgroundColor: t.badgeBg,
                    textShadow: "0 1px 1px rgba(10, 9, 8, 0.35)",
                  }}
                >
                  {t.label}
                </div>
              ))}
            </div>
          </div>

          {/* Live note tied to active tab */}
          <div
            key={tab}
            className="panel-enter rounded-2xl border border-dashed border-[var(--line-strong)] bg-[var(--bg)]/80 p-5"
          >
            <span className="inline-block font-mono text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] mb-1.5">
              {note.badge}
            </span>
            <h3 className="text-[17px] font-bold tracking-tight text-[var(--ink)]">
              {note.heading}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">
              {note.copy}
            </p>
          </div>
        </div>

        {/* Right phone mockup */}
        <div className="w-full max-w-[356px] mx-auto order-1 lg:order-2">
          <div className="rounded-[30px] bg-[var(--surface-2)] border-2 border-[var(--brutal-black)] p-2 shadow-[7px_7px_0_var(--brutal-black)]">
            <div className="flex flex-col rounded-[22px] bg-[#0E1013] border border-[rgba(243,244,246,0.14)] overflow-hidden min-h-[452px]">
              {/* App status bar */}
              <div className="flex items-center justify-between px-4 pt-3 pb-2 text-[11px] text-[#8F96A3] tabular">
                <span className="font-semibold text-[#F3F4F6]">19:29</span>
                <div className="w-12 h-1 rounded-full bg-[#252932]" />
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#6EE7B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
                  OFFLINE
                </span>
              </div>

              {/* Screen body */}
              <div className="flex-1 px-4 pb-3 pt-1">
                {tab === "beranda" && (
                  <div key="beranda" className="panel-enter space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <KlippyLogo size={24} />
                        <span className="text-sm font-semibold tracking-tight text-[#F3F4F6]">
                          Klippy
                        </span>
                      </div>
                      <span className="rounded-md bg-[#16191F] border border-[#252932] px-2 py-0.5 font-mono text-[10px] text-[#8F96A3]">
                        Des 2026
                      </span>
                    </div>

                    {/* Balance card */}
                    <div className="rounded-2xl bg-[#16191F] border border-[#252932] p-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-[#8F96A3]">
                          Total saldo (3 dompet)
                        </span>
                        <button
                          type="button"
                          onClick={() => setHideBalance((v) => !v)}
                          aria-label={hideBalance ? "Tampilkan saldo" : "Sembunyikan saldo"}
                          className="icon-btn-hover pressable rounded-md p-1 text-[#8F96A3] cursor-pointer"
                        >
                          {hideBalance ? <IconEyeOff size={15} /> : <IconEye size={15} />}
                        </button>
                      </div>
                      <p className="text-[28px] font-semibold tracking-[-0.03em] leading-tight text-[#F3F4F6] tabular">
                        {hideBalance ? "Rp ••••••••" : "Rp14.825.000"}
                      </p>

                      <div className="grid grid-cols-2 gap-2.5 mt-4 pt-3 border-t border-[#252932]">
                        <div>
                          <span className="block text-[11px] text-[#8F96A3]">
                            Pemasukan
                          </span>
                          <span className="block text-sm font-medium text-[#2FB980] tabular mt-0.5">
                            {hideBalance ? "••••••" : "+Rp9.515.000"}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#8F96A3]">
                            Pengeluaran
                          </span>
                          <span className="block text-sm font-medium text-[#E56464] tabular mt-0.5">
                            {hideBalance ? "••••••" : "-Rp207.500"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Recent transactions */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-[#8F96A3]">
                          Transaksi terbaru
                        </span>
                        <span className="text-[11px] text-[#4D8DFF]">
                          Lihat semua
                        </span>
                      </div>
                      <div className="divide-y divide-[#252932] rounded-2xl bg-[#16191F] border border-[#252932]">
                        {HOME_TXS.map((tx) => (
                          <div
                            key={`${tx.title}-${tx.time}`}
                            className="flex items-center justify-between gap-2 px-3 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#F3F4F6]">
                                {tx.title}
                              </p>
                              <p className="truncate text-[11px] text-[#8F96A3]">
                                {tx.meta}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p
                                className={`text-[13px] font-medium tabular ${
                                  tx.kind === "in" ? "text-[#2FB980]" : "text-[#F3F4F6]"
                                }`}
                              >
                                {hideBalance ? "••••" : tx.amount}
                              </p>
                              <p className="text-[10px] text-[#8F96A3] tabular">
                                {tx.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {tab === "review" && (
                  <div key="review" className="panel-enter space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2B2214] text-[#E0A44B]">
                          <IconFilePdf size={14} />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#F3F4F6]">
                            Review Mutasi PDF
                          </p>
                          <p className="text-[10px] text-[#8F96A3]">
                            BNI / wondr · 4 baris terbaca
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#2B2214] border border-[#E0A44B]/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E0A44B]">
                        PDF
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-[#12261F] border border-[#2FB980]/30 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <IconCheck size={14} className="text-[#2FB980] shrink-0" />
                        <span className="text-[11px] font-medium text-[#2FB980]">
                          Saldo berjalan cocok
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-[#2FB980] tabular">
                        Rp0 selisih
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {PDF_ROWS.map((row) => (
                        <div
                          key={`${row.title}-${row.meta}`}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                            row.status === "duplicate"
                              ? "bg-[#2B2214]/55 border-[#E0A44B]/30"
                              : "bg-[#16191F] border-[#252932]"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-medium text-[#F3F4F6]">
                              {row.title}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <p className="truncate text-[10px] text-[#8F96A3] tabular">
                                {row.meta}
                              </p>
                              {row.status === "duplicate" && (
                                <span className="shrink-0 rounded bg-[#2B2214] px-1.5 py-px text-[9px] font-semibold text-[#E0A44B]">
                                  Sudah ada
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 text-[12px] font-medium tabular ${
                              row.kind === "in" ? "text-[#2FB980]" : "text-[#F3F4F6]"
                            }`}
                          >
                            {row.amount}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#8F96A3] tabular">
                        3 transaksi siap disimpan
                      </span>
                      <span className="rounded-lg bg-[#4D8DFF] px-3 py-1.5 text-[11px] font-semibold text-[#0E1013]">
                        Simpan ke BNI
                      </span>
                    </div>
                  </div>
                )}

                {tab === "riwayat" && (
                  <div key="riwayat" className="panel-enter space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-[#F3F4F6]">Riwayat</p>
                      <span className="font-mono text-[11px] text-[#8F96A3] tabular">
                        {filteredHistory.length} tx
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: "semua", label: "Semua" },
                          { id: "keluar", label: "Pengeluaran" },
                          { id: "masuk", label: "Pemasukan" },
                        ] as const
                      ).map((chip) => {
                        const active = historyFilter === chip.id;
                        return (
                          <button
                            key={chip.id}
                            type="button"
                            onClick={() => setHistoryFilter(chip.id)}
                            className={`pressable rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer border ${
                              active
                                ? "bg-[#17243A] border-[#4D8DFF]/45 text-[#4D8DFF]"
                                : "bg-[#16191F] border-[#252932] text-[#8F96A3]"
                            }`}
                          >
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="divide-y divide-[#252932] rounded-2xl bg-[#16191F] border border-[#252932]">
                      {filteredHistory.map((tx) => (
                        <div
                          key={`${tx.title}-${tx.meta}`}
                          className="flex items-center justify-between gap-2 px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12.5px] font-medium text-[#F3F4F6]">
                              {tx.title}
                            </p>
                            <p className="truncate text-[10.5px] text-[#8F96A3] tabular">
                              {tx.meta} · {tx.wallet}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-[12.5px] font-medium tabular ${
                              tx.kind === "in" ? "text-[#2FB980]" : "text-[#F3F4F6]"
                            }`}
                          >
                            {tx.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 4-tab + center '+' bottom bar */}
              <div className="grid grid-cols-5 items-center border-t border-[#252932] bg-[#16191F] px-2 py-2 text-[10px]">
                <button
                  type="button"
                  onClick={() => setTab("beranda")}
                  className={`pressable flex flex-col items-center gap-0.5 cursor-pointer ${
                    tab === "beranda" ? "text-[#4D8DFF]" : "text-[#8F96A3]"
                  }`}
                >
                  <IconHome size={16} />
                  <span>Beranda</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab("riwayat")}
                  className={`pressable flex flex-col items-center gap-0.5 cursor-pointer ${
                    tab === "riwayat" ? "text-[#4D8DFF]" : "text-[#8F96A3]"
                  }`}
                >
                  <IconList size={16} />
                  <span>Riwayat</span>
                </button>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setTab("review")}
                    aria-label="Preview import PDF mutasi"
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#4D8DFF] text-[#0E1013] cursor-pointer"
                  >
                    <IconPlus size={18} strokeWidth={2.25} />
                  </button>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-[#8F96A3] opacity-70">
                  <IconScale size={16} />
                  <span>Laporan</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-[#8F96A3] opacity-70">
                  <IconWallet size={16} />
                  <span>Dompet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
