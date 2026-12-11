/** Hairline airfoil glyph used for empty / failed image states. */
export function AirfoilIcon({ className = "h-8 w-24" }) {
  return (
    <svg viewBox="0 0 120 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 22 C 18 8, 52 4, 82 9 C 100 12, 112 17, 116 21 C 108 24, 88 27, 62 28 C 36 29, 14 27, 4 22 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M4 22 L116 21" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" opacity=".6" />
      <path d="M30 6 v30 M70 6 v30" stroke="currentColor" strokeWidth="0.5" opacity=".35" />
    </svg>
  );
}
