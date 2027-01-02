import { KlippyLogo } from "@/components/klippy-logo";
import {
  StickerKlippyLogo,
  StickerManualSwap,
  StickerOcrScan,
  StickerPdfLock,
  StickerRupiahCoin,
  StickerSqliteShield,
} from "@/components/stickers";
import { HeroHeadline } from "@/components/hero-headline";
import { PhonePreview } from "@/components/phone-preview";
import { FaqAccordion } from "@/components/faq-accordion";
import { CopyBadge } from "@/components/copy-badge";
import { Reveal } from "@/components/reveal";
import { getLatestRelease, SITE } from "@/lib/site";
import {
  IconArchive,
  IconArrowUpRight,
  IconCopyCheck,
  IconDownload,
  IconGithub,
  IconScale,
  IconTag,
} from "@/components/icons";

const NAV_LINKS = [
  { href: "#cara-input", label: "Cara Input" },
  { href: "#fitur", label: "Fitur" },
  { href: "#faq", label: "FAQ" },
];

const HERO_STICKERS = [
  { id: "ocr", label: "Scan Bukti Transaksi", rotate: "-6deg", Component: StickerOcrScan, main: false },
  { id: "pdf", label: "Import PDF Ber-Password", rotate: "4deg", Component: StickerPdfLock, main: false },
  { id: "logo", label: "Klippy", rotate: "-2deg", Component: StickerKlippyLogo, main: true },
  { id: "sqlite", label: "Aman & Privat di HP", rotate: "5deg", Component: StickerSqliteShield, main: false },
  { id: "rp", label: "Hitungan Rupiah Pas", rotate: "-4deg", Component: StickerRupiahCoin, main: false },
];

const STACKED_INPUTS = [
  {
    num: "01",
    id: "scan-screenshot",
    eyebrow: "SCAN SCREENSHOT",
    title: "Scan Screenshot Mutasi",
    description:
      "Pilih foto bukti bayar atau mutasi dari galeri — nominal dan tanggal langsung terbaca otomatis di HP.",
    chips: ["Mobile Banking", "E-Wallet", "Format Generik"],
    bg: "var(--hl-blue)",
    ink: "var(--hl-blue-ink)",
    Sticker: StickerOcrScan,
    tilt: "-3deg",
  },
  {
    num: "02",
    id: "import-pdf",
    eyebrow: "IMPORT PDF",
    title: "Buka PDF Mutasi Ber-Password",
    description:
      "Catat puluhan transaksi sekaligus dari laporan PDF bank, termasuk yang dikunci password. Password tidak pernah disimpan.",
    chips: ["Banyak Halaman", "Aman Ber-Password"],
    bg: "var(--hl-yellow)",
    ink: "var(--hl-yellow-ink)",
    Sticker: StickerPdfLock,
    tilt: "2.5deg",
  },
  {
    num: "03",
    id: "input-manual",
    eyebrow: "INPUT MANUAL",
    title: "Catat Cepat & Pindah Saldo",
    description:
      "Catat pengeluaran tunai atau pindah saldo antar rekening tanpa mengganggu laporan bulanan.",
    chips: ["Pengeluaran", "Pemasukan", "Pindah Saldo"],
    bg: "var(--hl-mint)",
    ink: "var(--hl-mint-ink)",
    Sticker: StickerManualSwap,
    tilt: "-2.5deg",
  },
];

const HIGHLIGHTS = [
  {
    num: "01",
    icon: IconCopyCheck,
    title: "Anti dobel catat",
    description:
      "Tahu mana transaksi baru dan mana yang sudah pernah masuk, meski jajan dua kali di tempat yang sama.",
    glint: "glint-yellow",
    accentBg: "var(--hl-yellow)",
    accentInk: "var(--hl-yellow-ink)",
  },
  {
    num: "02",
    icon: IconTag,
    title: "Kategori otomatis",
    description:
      "Makan, belanja, transport, sampai tagihan langsung dikelompokkan otomatis — dan bebas ditambah sendiri.",
    glint: "glint-coral",
    accentBg: "var(--hl-coral)",
    accentInk: "var(--hl-coral-ink)",
  },
  {
    num: "03",
    icon: IconScale,
    title: "Saldo selalu cocok",
    description:
      "Saat impor laporan bulanan, Klippy ikut mengecek apakah pemasukan, pengeluaran, dan saldo akhir sudah sesuai.",
    glint: "glint-mint",
    accentBg: "var(--hl-mint)",
    accentInk: "var(--hl-mint-ink)",
  },
  {
    num: "04",
    icon: IconArchive,
    title: "Aman & mudah dicadangkan",
    description:
      "Semua data hanya tersimpan di HP sendiri. Mau ganti HP atau buka di Excel? Cadangkan ke satu file kapan saja.",
    glint: "glint-blue",
    accentBg: "var(--hl-blue)",
    accentInk: "var(--hl-blue-ink)",
  },
];

export default async function HomePage() {
  const release = await getLatestRelease();

  return (
    <div id="top" className="min-h-dvh flex flex-col">
      {/* Minimal tactile navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
          <a
            href="#top"
            className="pressable inline-flex items-center gap-2.5 rounded-xl"
          >
            <KlippyLogo size={30} />
            <span className="text-[16px] font-bold tracking-tight text-[var(--ink)]">
              klippy<span className="text-[var(--hl-blue)]">.</span>
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-muted)] tabular">
              {release.version}
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link rounded-full px-3.5 py-1 text-[13px] font-medium text-[var(--ink-muted)] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={release.apkUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-brutal btn-brutal-light inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 text-[13px] font-bold text-[var(--brutal-black)]"
          >
            <IconDownload size={14} />
            <span>Download APK</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. Centered Neo-Brutalist Hero */}
        <section className="mx-auto max-w-5xl px-5 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          {/* Tilted die-cut sticker row */}
          <div className="hero-stagger hero-stagger-1 flex flex-col items-center mb-8">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
              {HERO_STICKERS.map((s) => {
                const Sticker = s.Component;
                return (
                  <div
                    key={s.id}
                    className="sticker-svg inline-flex items-center justify-center select-none"
                    style={{ transform: `rotate(${s.rotate})` }}
                    title={s.label}
                  >
                    <Sticker size={s.main ? 76 : 62} className={s.main ? "h-[64px] w-[64px] sm:h-[78px] sm:w-[78px]" : "h-[52px] w-[52px] sm:h-[64px] sm:w-[64px]"} />
                  </div>
                );
              })}
            </div>
            <span className="font-hand mt-3 text-[13px] text-[var(--ink-muted)]">
              offline money manager · android
            </span>
          </div>

          {/* Interactive highlighter marker headline */}
          <HeroHeadline />

          <p className="hero-stagger hero-stagger-3 mx-auto mt-6 max-w-[54ch] text-center text-[15px] sm:text-[17px] leading-[1.65] text-[var(--ink-muted)]">
            Cukup pilih{" "}
            <span className="text-[var(--ink)] underline decoration-[var(--hl-blue)] decoration-2 underline-offset-4">
              foto mutasi atau file PDF dari bank
            </span>{" "}
            — Klippy langsung merapikan catatan keuanganmu di HP. Tanpa akun,
            tanpa internet, dan datamu tetap aman di tanganmu.
          </p>

          {/* Pill CTAs */}
          <div className="hero-stagger hero-stagger-4 mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={release.apkUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-brutal btn-brutal-light inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-[14px] font-bold text-[var(--brutal-black)]"
            >
              <IconDownload size={16} />
              <span>Download APK</span>
              <span className="rounded-full bg-[var(--brutal-black)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink)] tabular">
                {release.version}
              </span>
            </a>

            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost btn-brutal-dark inline-flex items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--surface)] px-6 py-3 text-[14px] font-semibold text-[var(--ink)]"
            >
              <IconGithub size={16} />
              <span>Lihat GitHub</span>
              <IconArrowUpRight size={14} className="text-[var(--ink-muted)]" />
            </a>
          </div>
        </section>

        {/* Interactive Phone Preview Stage */}
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-6 sm:pb-24 hero-stage">
          <PhonePreview />
        </section>

        {/* 2. 3 Stacked Full-Width Pastel Neo-Brutalist Cards */}
        <section
          id="cara-input"
          className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20 border-t border-[var(--line)] scroll-mt-16"
        >
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="font-hand text-[15px] text-[var(--hl-yellow-text)] mb-1">
                  tombol + di tengah
                </p>
                <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--ink)]">
                  Tiga cara{" "}
                  <span className="hl-pill bg-[var(--hl-blue)] text-[var(--hl-blue-ink)] -rotate-1">
                    catat mutasi
                  </span>
                  .
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {STACKED_INPUTS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="pressable rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink-muted)]"
                  >
                    {s.num}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            {STACKED_INPUTS.map((item, idx) => {
              const Sticker = item.Sticker;
              return (
                <Reveal key={item.id} delayMs={idx * 55}>
                  <article
                    id={item.id}
                    className="card-brutal dot-grid-dark rounded-[24px] p-6 sm:p-8 scroll-mt-24"
                    style={{ backgroundColor: item.bg, color: item.ink }}
                  >
                    <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="rounded-full bg-[#141311] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F5F2EB] tabular">
                            {item.num}
                          </span>
                          <span className="font-mono text-[11px] font-bold tracking-wider uppercase opacity-80">
                            {item.eyebrow}
                          </span>
                        </div>

                        <h3 className="text-[24px] sm:text-[30px] font-bold tracking-[-0.025em] leading-tight">
                          {item.title}
                        </h3>

                        <p className="mt-2.5 text-[15px] leading-relaxed font-medium opacity-85">
                          {item.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border-[1.5px] border-[#141311]/75 bg-[#F5F2EB]/65 px-3 py-1 text-[12px] font-bold"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Custom die-cut sticker illustration */}
                      <div
                        className="sticker-svg hidden md:flex shrink-0 items-center justify-center"
                        style={{ transform: `rotate(${item.tilt})` }}
                      >
                        <Sticker size={124} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 3. Highlight Fitur (4 kartu ringkas) */}
        <section
          id="fitur"
          className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20 border-t border-[var(--line)] scroll-mt-16"
        >
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="font-hand text-[15px] text-[var(--hl-coral-text)] mb-1">
                kenapa enak dipakai
              </p>
              <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--ink)]">
                Rapi tanpa{" "}
                <span className="hl-pill bg-[var(--hl-mint)] text-[var(--hl-mint-ink)] rotate-1">
                  bikin pusing
                </span>
                .
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={(idx % 2) * 45}>
                  <div
                    className={`card-dark-brutal ${item.glint} flex h-full flex-col rounded-2xl bg-[var(--surface)] p-6`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--brutal-black)] shadow-[2px_2px_0_var(--brutal-black)]"
                        style={{ backgroundColor: item.accentBg, color: item.accentInk }}
                      >
                        <Icon size={17} />
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[var(--ink-muted)] tabular">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="text-[17px] font-bold tracking-tight text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 5. FAQ Section */}
        <section
          id="faq"
          className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20 border-t border-[var(--line)] scroll-mt-16"
        >
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
            <Reveal>
              <div>
                <p className="font-hand text-[15px] text-[var(--hl-blue-text)] mb-1">
                  tanya jawab singkat
                </p>
                <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--ink)]">
                  Jawaban{" "}
                  <span className="hl-pill bg-[var(--hl-yellow)] text-[var(--hl-yellow-ink)] -rotate-1">
                    jujur
                  </span>{" "}
                  soal batasannya.
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                  Termasuk cara Klippy menangani PDF bank ber-password dan apa
                  yang sengaja tidak ada di versi sekarang.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        {/* 6. Bold Bottom CTA Card (fajrifarid.com kontak card energy) */}
        <section
          id="download"
          className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24 border-t border-[var(--line)] scroll-mt-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <Reveal>
              <div>
                <p className="font-hand text-[15px] text-[var(--hl-blue-text)] mb-2">
                  coba sekarang
                </p>
                <h2 className="text-[32px] sm:text-[44px] font-bold tracking-[-0.03em] leading-[1.1] text-[var(--ink)]">
                  Siap catat mutasi tanpa bikin{" "}
                  <span className="hl-pill bg-[var(--hl-coral)] text-[var(--hl-coral-ink)] -rotate-1">
                    ribet sendiri
                  </span>
                  ?
                </h2>
                <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  Unduh APK Klippy langsung untuk Android. Tidak perlu buat
                  akun, tidak ada langganan, dan data tetap 100% milik Anda di
                  HP.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="dot-grid glint-coral relative rounded-[24px] border-2 border-[var(--line-strong)] bg-[#2A201A] p-6 shadow-[6px_6px_0_rgba(0,0,0,0.65)]">
                {/* Floating tilted logo sticker */}
                <div
                  className="sticker-svg absolute -top-6 -right-4 flex items-center justify-center"
                  style={{ transform: "rotate(7deg)" }}
                >
                  <StickerKlippyLogo size={68} />
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/80 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink)] mb-4">
                  <span className="h-2 w-2 rounded-full bg-[var(--hl-coral)]" />
                  <span>Android · Offline-first</span>
                </div>

                <h3 className="text-[22px] font-bold tracking-tight text-[var(--ink)] mb-4">
                  Klippy {release.version}
                </h3>

                <CopyBadge value={release.apkName} />

                <div className="mt-4 space-y-2.5">
                  <a
                    href={release.apkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-brutal btn-brutal-light flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-[14px] font-bold text-[var(--brutal-black)]"
                  >
                    <IconDownload size={16} />
                    <span>Download APK sekarang →</span>
                  </a>

                  <a
                    href={SITE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost btn-brutal-dark flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--line-strong)] bg-[var(--bg)]/80 px-5 py-2.5 text-[13.5px] font-semibold text-[var(--ink)]"
                  >
                    <IconGithub size={15} />
                    <span>Buka repository GitHub ↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-[13px] text-[var(--ink-muted)]">
          <div className="flex items-center gap-2.5">
            <KlippyLogo size={22} />
            <span>
              Klippy{" "}
              <span className="font-mono text-[12px] tabular">{release.version}</span>{" "}
              · Pencatat keuangan offline untuk Android
            </span>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <a href="#cara-input" className="nav-link rounded-md px-1.5 py-0.5 transition-colors duration-150">
              Cara Input
            </a>
            <a href="#faq" className="nav-link rounded-md px-1.5 py-0.5 transition-colors duration-150">
              FAQ
            </a>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-link rounded-md px-1.5 py-0.5 transition-colors duration-150"
            >
              GitHub
            </a>
            <a href="#top" className="nav-link rounded-md px-1.5 py-0.5 transition-colors duration-150">
              Ke atas ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
