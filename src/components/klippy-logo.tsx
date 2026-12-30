interface KlippyLogoProps {
  size?: number;
  className?: string;
}

/**
 * Exact SVG translation of KlippyLogo (klippy_logo.dart):
 * - Rounded square plate #1D222B with stroke #2F3644
 * - Geometric K: off-white vertical stem (#F3F4F6) + cobalt clip-chevron (#4D8DFF) with rounded caps
 */
export function KlippyLogo({ size = 32, className }: KlippyLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Klippy logo"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#1D222B"
        stroke="#2F3644"
        strokeWidth="1.5"
      />
      <line
        x1="14"
        y1="11"
        x2="14"
        y2="29"
        stroke="#F3F4F6"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M27.5 11.5L18.5 20L27.5 28.5"
        stroke="#4D8DFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
