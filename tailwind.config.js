/** @type {import('tailwindcss').Config} */

// Subtle fractal-noise texture used for the "matte" surface. Rendered as an
// overlay at 3-4% opacity (see .noise in src/index.css).
const NOISE_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// Tailwind colour backed by a CSS variable, with opacity-modifier support (bg-panel/70)
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      // Colours are CSS variables (space-separated RGB channels, defined in
      // src/index.css :root) so the palette can be swapped at runtime, e.g. by
      // /theme-preview. The :root defaults are the live "Hangar" palette.
      colors: {
        ink: c("ink"),
        inkdim: c("inkdim"),
        hangar: c("hangar"),
        hangardeep: c("hangardeep"),
        linecyan: c("linecyan"),
        brass: c("brass"),
        signal: c("signal"),
        panel: c("panel"),
        panelhi: c("panelhi"),
        // Division accents (Team Garuda / Team Thestral)
        garuda: c("garuda"),
        thestral: c("thestral"),
        // Hairline helpers (ink at low alpha)
        hairline: "rgb(var(--c-ink) / 0.10)",
        hairlinestrong: "rgb(var(--c-ink) / 0.18)",
      },
      fontFamily: {
        body: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        display: ['"Big Shoulders Display"', "Impact", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      // Fluid type scale (clamp) — 360px → 1440px
      fontSize: {
        "display-2xl": ["clamp(3.25rem, 2.1rem + 5.6vw, 7.5rem)", { lineHeight: "0.9", letterSpacing: "-0.01em" }],
        "display-xl": ["clamp(2.6rem, 1.8rem + 3.8vw, 5.25rem)", { lineHeight: "0.92", letterSpacing: "-0.005em" }],
        "display-lg": ["clamp(2.1rem, 1.6rem + 2.4vw, 3.75rem)", { lineHeight: "0.95" }],
        "display-md": ["clamp(1.6rem, 1.35rem + 1.2vw, 2.4rem)", { lineHeight: "1" }],
        "display-sm": ["clamp(1.3rem, 1.2rem + 0.5vw, 1.65rem)", { lineHeight: "1.05" }],
        lede: ["clamp(1.02rem, 0.97rem + 0.25vw, 1.2rem)", { lineHeight: "1.6" }],
        label: ["0.72rem", { lineHeight: "1.2", letterSpacing: "0.14em" }],
        micro: ["0.66rem", { lineHeight: "1.2", letterSpacing: "0.12em" }],
      },
      spacing: {
        // 8px rhythm extras
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      maxWidth: {
        prose: "64ch",
      },
      boxShadow: {
        // 1px inner top highlight — the "gloss" seasoning
        gloss: "inset 0 1px 0 rgba(255,255,255,0.06)",
        "gloss-lg": "inset 0 1px 0 rgba(255,255,255,0.08), 0 1px 0 rgba(0,0,0,0.35), 0 24px 48px -24px rgba(0,0,0,0.55)",
        lift: "inset 0 1px 0 rgba(255,255,255,0.08), 0 18px 40px -20px rgba(0,0,0,0.7)",
        brass: "inset 0 1px 0 rgba(255,255,255,0.28), 0 8px 24px -10px rgb(var(--c-brass) / 0.55)",
        focus: "0 0 0 2px rgb(var(--c-hangardeep)), 0 0 0 4px rgb(var(--c-linecyan))",
      },
      backgroundImage: {
        noise: NOISE_SVG,
        grid: "linear-gradient(to right, rgb(var(--c-linecyan) / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-linecyan) / 0.07) 1px, transparent 1px)",
        "grid-fine":
          "linear-gradient(to right, rgb(var(--c-linecyan) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-linecyan) / 0.045) 1px, transparent 1px)",
        specular: "linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.0) 38%)",
        "specular-brass": "linear-gradient(180deg, rgb(var(--c-brass-hi)) 0%, rgb(var(--c-brass)) 55%, rgb(var(--c-brass-lo)) 100%)",
        vignette: "radial-gradient(ellipse at 50% 0%, rgb(var(--c-linecyan) / 0.08), transparent 60%)",
      },
      backgroundSize: {
        grid: "64px 64px",
        "grid-fine": "16px 16px",
      },
      transitionTimingFunction: {
        aero: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        "status-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        sweep: "sweep 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        "status-pulse": "status-pulse 2.4s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
