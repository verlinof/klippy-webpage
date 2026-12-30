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
      "Ya. Versi saat ini (v0.1.0) fokus untuk Android karena dibangun dengan Flutter, Google ML Kit Text Recognition, dan pdfbox-android. Versi iOS dan web belum tersedia.",
  },
  {
    num: "02",
    question: "Apakah aman membuka PDF mutasi bank yang ber-password?",
    answer:
      "Aman. PDF dibuka secara offline langsung di HP menggunakan Apache PDFBox. Password hanya dipakai sesaat di RAM untuk membuka dokumen — tidak pernah disimpan ke database maupun dikirim ke server. File cache sementara langsung dihapus begitu teks selesai dibaca atau saat Anda membatalkan.",
  },
  {
    num: "03",
    question: "Mendukung bank dan e-wallet apa saja?",
    answer:
      "Untuk scan screenshot (OCR), sudah dioptimalkan untuk BNI / wondr, Mandiri / Livin', GoPay, dan format generik. Untuk import PDF digital multi-halaman, saat ini dioptimalkan untuk Laporan Mutasi Rekening BNI / wondr (dengan verifikasi saldo berjalan & jam asli) plus fallback generik. PDF hasil scan gambar otomatis diarahkan ke fitur screenshot.",
  },
  {
    num: "04",
    question: "Bagaimana jika saya ganti HP?",
    answer:
      "Seluruh database SQLite Anda dapat dibackup ke satu file JSON dari menu Pengaturan → Backup & pulihkan data. Di HP baru, cukup restore file JSON tersebut dengan mode replace maupun merge. Ada juga export CSV standar (RFC-4180) untuk bulan berjalan atau seluruh transaksi.",
  },
  {
    num: "05",
    question: "Apakah ada login, cloud sync, atau AI/LLM eksternal?",
    answer:
      "Tidak ada. Klippy sengaja tidak menyediakan login, sinkronisasi cloud otomatis, koneksi ke API/internet banking, ataupun server AI eksternal untuk membaca mutasi. Anda tidak perlu menyerahkan kredensial bank ke siapa pun.",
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
