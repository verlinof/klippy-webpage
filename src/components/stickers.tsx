import type { SVGProps } from "react";

type StickerProps = SVGProps<SVGSVGElement> & { size?: number };

/**
 * Custom Tactile Neo-Brutalist Die-Cut Sticker SVGs:
 * - Warm cream (#F5F2EB) outer die-cut ring
 * - Bold uniform black ink (#0A0908) outlines
 * - Klippy highlighter palette (#6EA8FF, #F5C842, #6EE7B7, #FF9573, #1D222B)
 * - Subtle flat shading & halftone dots (no gradients, no 3D)
 */

export function StickerKlippyLogo({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Klippy sticker logo"
      {...props}
    >
      {/* Cream die-cut outer sticker plate */}
      <rect x="6" y="6" width="68" height="68" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Dark charcoal squircle */}
      <rect x="13" y="13" width="54" height="54" rx="13" fill="#1D222B" stroke="#0A0908" strokeWidth="3" />
      {/* Subtle corner halftone dots */}
      <circle cx="56" cy="23" r="1.6" fill="#6EA8FF" opacity="0.45" />
      <circle cx="56" cy="29" r="1.2" fill="#6EA8FF" opacity="0.3" />
      <circle cx="50" cy="23" r="1.2" fill="#6EA8FF" opacity="0.3" />
      {/* Geometric K: off-white vertical stem + cobalt clip chevron */}
      <line x1="29" y1="26" x2="29" y2="54" stroke="#F5F2EB" strokeWidth="6.5" strokeLinecap="round" />
      <path
        d="M51 27L37 40L51 53"
        stroke="#6EA8FF"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StickerOcrScan({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Scan screenshot sticker"
      {...props}
    >
      {/* Die-cut cream base */}
      <rect x="7" y="7" width="66" height="66" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Cobalt fill */}
      <rect x="14" y="14" width="52" height="52" rx="13" fill="#6EA8FF" stroke="#0A0908" strokeWidth="3" />
      {/* Viewfinder brackets */}
      <path d="M22 30V24a2 2 0 0 1 2-2h6" stroke="#0A0908" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 22h6a2 2 0 0 1 2 2v6" stroke="#0A0908" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 50v6a2 2 0 0 1-2 2h-6" stroke="#0A0908" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 58h-6a2 2 0 0 1-2-2v-6" stroke="#0A0908" strokeWidth="3" strokeLinecap="round" />
      {/* Receipt card */}
      <rect x="27" y="25" width="26" height="30" rx="4" fill="#F5F2EB" stroke="#0A0908" strokeWidth="2.75" />
      <line x1="33" y1="33" x2="47" y2="33" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="33" y1="39" x2="43" y2="39" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="33" y1="47" x2="47" y2="47" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      {/* Active scan line */}
      <line x1="22" y1="43" x2="58" y2="43" stroke="#F5C842" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="22" y1="43" x2="58" y2="43" stroke="#0A0908" strokeWidth="1" strokeLinecap="round" strokeDasharray="3 3" />
    </svg>
  );
}

export function StickerPdfLock({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PDF ber-password sticker"
      {...props}
    >
      {/* Die-cut cream base */}
      <rect x="7" y="7" width="66" height="66" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Amber yellow fill */}
      <rect x="14" y="14" width="52" height="52" rx="13" fill="#F5C842" stroke="#0A0908" strokeWidth="3" />
      {/* Ledger document */}
      <path
        d="M24 22a3 3 0 0 1 3-3h15l10 10v24a3 3 0 0 1-3 3H27a3 3 0 0 1-3-3V22Z"
        fill="#F5F2EB"
        stroke="#0A0908"
        strokeWidth="2.75"
        strokeLinejoin="round"
      />
      <path d="M42 19v10h10" stroke="#0A0908" strokeWidth="2.5" strokeLinejoin="round" fill="#E3D9C6" />
      <line x1="30" y1="36" x2="46" y2="36" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="42" x2="42" y2="42" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="48" x2="39" y2="48" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" />
      {/* Chunky coral padlock clipped bottom-right */}
      <path d="M46 43v-4a4.5 4.5 0 0 1 9 0v4" stroke="#0A0908" strokeWidth="2.75" strokeLinecap="round" />
      <rect x="42" y="42" width="17" height="14" rx="3.5" fill="#FF9573" stroke="#0A0908" strokeWidth="2.75" />
      <circle cx="50.5" cy="48.5" r="2" fill="#0A0908" />
    </svg>
  );
}

export function StickerSqliteShield({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SQLite lokal sticker"
      {...props}
    >
      {/* Die-cut cream base */}
      <rect x="7" y="7" width="66" height="66" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Mint green fill */}
      <rect x="14" y="14" width="52" height="52" rx="13" fill="#6EE7B7" stroke="#0A0908" strokeWidth="3" />
      {/* Stacked database cylinder */}
      <path d="M23 30v19c0 3.8 6.7 7 15 7s15-3.2 15-7V30" fill="#F5F2EB" stroke="#0A0908" strokeWidth="2.75" />
      <ellipse cx="38" cy="30" rx="15" ry="6.5" fill="#F5F2EB" stroke="#0A0908" strokeWidth="2.75" />
      <path d="M23 39.5c0 3.8 6.7 7 15 7s15-3.2 15-7" stroke="#0A0908" strokeWidth="2.5" />
      {/* Small cobalt shield check badge */}
      <path
        d="M52 38l9 3v7c0 5-4 8.5-9 10.5-5-2-9-5.5-9-10.5v-7l9-3Z"
        fill="#6EA8FF"
        stroke="#0A0908"
        strokeWidth="2.75"
        strokeLinejoin="round"
      />
      <path
        d="M48.5 47.5l2.5 2.5 4.8-5"
        stroke="#0A0908"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StickerRupiahCoin({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Koin Rupiah sticker"
      {...props}
    >
      {/* Die-cut cream base */}
      <rect x="7" y="7" width="66" height="66" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Coral fill */}
      <rect x="14" y="14" width="52" height="52" rx="13" fill="#FF9573" stroke="#0A0908" strokeWidth="3" />
      {/* Coin outer */}
      <circle cx="40" cy="40" r="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3" />
      {/* Coin inner ring */}
      <circle cx="40" cy="40" r="14" fill="#F5C842" stroke="#0A0908" strokeWidth="2.2" strokeDasharray="3.5 3" />
      {/* Bold Rp mark */}
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#0A0908"
        fontSize="18"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.5"
      >
        Rp
      </text>
      {/* Tiny sparkle */}
      <circle cx="23" cy="23" r="2.2" fill="#F5F2EB" stroke="#0A0908" strokeWidth="1.5" />
    </svg>
  );
}

export function StickerManualSwap({ size = 64, ...props }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Input manual dan transfer sticker"
      {...props}
    >
      {/* Die-cut cream base */}
      <rect x="7" y="7" width="66" height="66" rx="19" fill="#F5F2EB" stroke="#0A0908" strokeWidth="3.5" />
      {/* Mint green fill */}
      <rect x="14" y="14" width="52" height="52" rx="13" fill="#6EE7B7" stroke="#0A0908" strokeWidth="3" />
      {/* Plus badge */}
      <circle cx="33" cy="33" r="12" fill="#F5F2EB" stroke="#0A0908" strokeWidth="2.75" />
      <path d="M33 27v12M27 33h12" stroke="#0A0908" strokeWidth="3" strokeLinecap="round" />
      {/* Swap arrows */}
      <path d="M39 50h16m0 0-5-5m5 5-5 5" stroke="#0A0908" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 42h-4" stroke="#0A0908" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
