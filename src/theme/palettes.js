// Colour palettes for Aero FCRIT. Used by /theme-preview to restyle the whole
// site live (it overrides the CSS variables defined in src/index.css :root).
// The `live: true` palette matches :root in src/index.css. To switch the site to
// another palette, copy its values into :root and move `live: true` to it.
//
// Token → role
//   hangar      Primary background          hangardeep  Deep sections, text on accent buttons
//   panel       Surface / card layer        panelhi     Elevated surface (raised cards, hover)
//   ink         Primary text                inkdim      Muted text
//   linecyan    Technical accent: data, grid lines, focus rings, CAD viewport
//   brass       Primary brand accent: CTAs, active states, highlights (+ brass-hi/-lo for the CTA gradient)
//   signal      Status / alert dots
//   garuda      Team Garuda (fixed-wing) division accent
//   thestral    Team Thestral (multirotor) division accent
//   border      Hairline borders are ink at 10% / 18%; `borderHex` is that hairline over the background.

export const PALETTES = [
  {
    id: "stratos",
    name: "Stratos Navy (live)",
    live: true,
    tagline: "Aerospace-industry blue: most corporate-ready",
    summary:
      "Night-sky navy reads as 'aerospace programme' to sponsors and judges (the colour language of avionics displays and defence primes). Amber brand accent for CTAs, sky-blue technical linework, Garuda sunset-orange vs Thestral mint.",
    tokens: {
      hangar: "#0b1220",
      hangardeep: "#070c16",
      panel: "#111b2e",
      panelhi: "#18253d",
      ink: "#eef2f8",
      inkdim: "#a9b6c8",
      linecyan: "#72c7f2",
      brass: "#f4b440",
      "brass-hi": "#ffc964",
      "brass-lo": "#dc9a24",
      signal: "#ff5e3a",
      garuda: "#ff8f45",
      thestral: "#4fe0c6",
      scroll: "#22324f",
      "scroll-hi": "#2f4468",
    },
  },
  {
    id: "hangar",
    name: "Hangar (previous)",
    tagline: "The site palette until Dec 2026",
    summary: "Hangar green with brass and cyan. Distinctive and AA-compliant at full strength; no separate division colours, and small labels drawn at 60–70% opacity fall below AA.",
    tokens: {
      hangar: "#122420",
      hangardeep: "#0c1a17",
      panel: "#1a342c",
      panelhi: "#213f36",
      ink: "#f1ecdd",
      inkdim: "#afc0b6",
      linecyan: "#7fc8be",
      brass: "#ce9e52",
      "brass-hi": "#ddb46f",
      "brass-lo": "#b98a42",
      signal: "#e2572b",
      garuda: "#ce9e52",
      thestral: "#7fc8be",
      scroll: "#2b4c43",
      "scroll-hi": "#3a6155",
    },
  },
  {
    id: "hangar-refined",
    name: "Hangar Refined",
    tagline: "Evolution: same identity, sharper contrast",
    summary:
      "Keeps the club's hangar-green identity that people already associate with Aero FCRIT, but lifts muted-text contrast, deepens the background for 3D viewports, and gives each division its own colour: Garuda flame-gold, Thestral twilight-violet.",
    tokens: {
      hangar: "#0f1f1b",
      hangardeep: "#091512",
      panel: "#162d26",
      panelhi: "#1f3b33",
      ink: "#f5f1e6",
      inkdim: "#bfcec5",
      linecyan: "#86d3c8",
      brass: "#dcaa5e",
      "brass-hi": "#ebc180",
      "brass-lo": "#c38f43",
      signal: "#f06a3c",
      garuda: "#f0a43c",
      thestral: "#a99cff",
      scroll: "#29473f",
      "scroll-hi": "#3a5f54",
    },
  },
  {
    id: "carbon",
    name: "Carbon Afterburner",
    tagline: "Motorsport-grade graphite: boldest, most modern",
    summary:
      "Neutral carbon-fibre graphite lets photos, flight footage and 3D models carry the colour. A single afterburner-orange brand accent gives sharp, high-energy CTAs; steel-blue technical lines; Garuda gold vs Thestral electric-blue.",
    tokens: {
      hangar: "#111214",
      hangardeep: "#0a0b0c",
      panel: "#18191c",
      panelhi: "#222428",
      ink: "#f4f2ee",
      inkdim: "#abafb6",
      linecyan: "#8fbadc",
      brass: "#ff6b35",
      "brass-hi": "#ff8a5b",
      "brass-lo": "#e8541f",
      signal: "#ffc23d",
      garuda: "#ffb22e",
      thestral: "#4cc6ff",
      scroll: "#2c2e33",
      "scroll-hi": "#3c3f46",
    },
  },
];

export const hexToChannels = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// --- WCAG contrast helpers -------------------------------------------------
const lin = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const lum = (hex) => {
  const [r, g, b] = rgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
/** Blend `fg` at `alpha` over `bg` → hex (used for hairline borders). */
export const blend = (fg, bg, alpha) => {
  const f = rgb(fg);
  const b = rgb(bg);
  return "#" + f.map((v, i) => Math.round(v * alpha + b[i] * (1 - alpha)).toString(16).padStart(2, "0")).join("");
};
export const grade = (r) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "Fail");

/** The contrast pairs that matter on this site. */
export function contrastReport(t) {
  return [
    ["Body text on background", t.ink, t.hangar],
    ["Body text on card", t.ink, t.panel],
    ["Muted text on background", t.inkdim, t.hangar],
    ["Muted text on card", t.inkdim, t.panel],
    ["Muted text on elevated", t.inkdim, t.panelhi],
    ["CTA label on brand accent", t.hangardeep, t.brass],
    ["Brand accent on background", t.brass, t.hangar],
    ["Technical accent on background", t.linecyan, t.hangar],
    ["Garuda accent on card", t.garuda, t.panel],
    ["Thestral accent on card", t.thestral, t.panel],
  ].map(([label, fg, bg]) => {
    const r = contrast(fg, bg);
    return { label, fg, bg, ratio: r, grade: grade(r) };
  });
}
