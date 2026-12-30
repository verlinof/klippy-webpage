"use client";

import { useEffect, useRef, useState } from "react";
import { IconChevronDown } from "./icons";

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    num: "01",
    question: "Apakah Klippy hanya tersedia untuk Android?",
    answer:
      "Ya, untuk saat ini Klippy baru tersedia untuk HP Android. Versi iPhone (iOS) dan web belum tersedia.",
  },
  {
    num: "02",
    question: "Apakah aman membuka PDF mutasi bank yang ber-password?",
    answer:
      "Aman. Semuanya diproses langsung di HP kamu tanpa koneksi internet. Password hanya dipakai sesaat untuk membuka file — tidak pernah disimpan atau dikirim ke mana pun, dan file sementara langsung dihapus otomatis setelah selesai dibaca.",
  },
  {
    num: "03",
    question: "Bisa dipakai untuk bank dan e-wallet apa saja?",
    answer:
      "Untuk scan screenshot, Klippy bisa membaca berbagai tampilan mobile banking, e-wallet, maupun format umum lainnya. Untuk laporan mutasi PDF, saat ini sudah dioptimalkan untuk format laporan digital umum (termasuk PDF yang dikunci password).",
  },
  {
    num: "04",
    question: "Bagaimana kalau saya ganti HP?",
    answer:
      "Tenang, kamu bisa menyimpan cadangan semua catatan ke satu file dari menu Pengaturan. Di HP baru, tinggal pilih file tersebut untuk mengembalikan semua data. Kamu juga bisa mengekspor catatan ke format tabel agar mudah dibuka di Excel atau Google Sheets.",
  },
  {
    num: "05",
    question: "Apakah perlu daftar akun atau menghubungkan rekening bank?",
    answer:
      "Tidak perlu. Klippy sengaja tidak meminta login, tidak menyimpan data di internet, dan tidak pernah meminta akses ke akun mobile banking kamu — jadi kamu tetap memegang kendali penuh atas privasimu.",
  },
];

function AccordionRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    setHeight(isOpen ? el.scrollHeight : 0);
  }, [isOpen]);

  return (
    <div
      className={`rounded-2xl border-2 transition-colors duration-150 ${
        isOpen
          ? "bg-[var(--surface-2)] border-[var(--line-strong)] shadow-[4px_4px_0_rgba(0,0,0,0.6)]"
          : "bg-[var(--surface)] border-[var(--line)] shadow-[3px_3px_0_rgba(0,0,0,0.45)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="faq-trigger pressable flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular border border-[var(--brutal-black)] ${
              isOpen
                ? "bg-[var(--hl-yellow)] text-[var(--hl-yellow-ink)]"
                : "bg-[var(--bg)] text-[var(--ink-muted)]"
            }`}
          >
            {item.num}
          </span>
          <span className="text-[15px] font-semibold text-[var(--ink)]">
            {item.question}
          </span>
        </div>
        <IconChevronDown
          size={17}
          className="accordion-chevron shrink-0 text-[var(--ink-muted)]"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      <div
        className="accordion-panel"
        style={{
          height,
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? "visible" : "hidden",
        }}
        aria-hidden={!isOpen}
      >
        <div
          ref={innerRef}
          className="px-5 pb-5 pl-[54px] pr-8 text-[14px] leading-relaxed text-[var(--ink-muted)]"
        >
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => (
        <AccordionRow
          key={item.question}
          item={item}
          isOpen={openIndex === idx}
          onToggle={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
        />
      ))}
    </div>
  );
}
