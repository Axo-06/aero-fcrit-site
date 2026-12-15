// /theme-preview — design review page (not linked, not indexed).
// Renders the full proposed homepage and lets you switch the whole site's
// palette live. Nothing here changes production pages: palettes are applied
// as CSS-variable overrides on <html> only while this route is open.
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Eye, Palette, SwatchBook, X } from "lucide-react";
import { DIVISIONS } from "../data/site.js";
import { PROJECTS, getProject } from "../data/projects.js";
import { PALETTES, blend, contrastReport, hexToChannels } from "../theme/palettes.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { cn } from "../lib/utils.js";
import { renderMarkdown } from "../lib/markdown.js";
import Hero from "../components/sections/Hero.jsx";
import CredibilityStrip from "../components/sections/CredibilityStrip.jsx";
import FeaturedProjects from "../components/sections/FeaturedProjects.jsx";
import AchievementsPreview from "../components/sections/AchievementsPreview.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";
import PartnersStrip from "../components/sections/PartnersStrip.jsx";
import ContactRoutes from "../components/sections/ContactRoutes.jsx";
import BlogCard from "../components/blog/BlogCard.jsx";
import CadViewer from "../components/cad/CadViewer.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";

/* ------------------------------------------------------------------ */
/*  Palette application                                                */
/* ------------------------------------------------------------------ */

function useApplyPalette(palette) {
  useEffect(() => {
    const root = document.documentElement;
    const keys = Object.keys(palette.tokens);
    for (const k of keys) root.style.setProperty(`--c-${k}`, hexToChannels(palette.tokens[k]));
    root.dataset.palette = palette.id;
    return () => {
      for (const k of keys) root.style.removeProperty(`--c-${k}`);
      delete root.dataset.palette;
    };
  }, [palette]);
}

function useNoIndex() {
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ThemePreview() {
  usePageMeta({ title: "Theme preview", path: "/theme-preview" });
  useNoIndex();

  const [params, setParams] = useSearchParams();
  const live = PALETTES.find((p) => p.live) || PALETTES[0];
  const selected = PALETTES.find((p) => p.id === params.get("palette")) || live;
  const [comparing, setComparing] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const active = comparing ? live : selected;
  useApplyPalette(active);

  const choose = (id) => {
    const next = new URLSearchParams(params);
    next.set("palette", id);
    setParams(next, { replace: true });
  };

  // Keyboard: 1–4 pick a palette, hold C to compare with the live palette
  useEffect(() => {
    const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
    const down = (e) => {
      if (typing() || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= PALETTES.length) choose(PALETTES[n - 1].id);
      if (e.key === "c" || e.key === "C") setComparing(true);
    };
    const up = (e) => (e.key === "c" || e.key === "C") && setComparing(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  return (
    <>
      <ThemeBar
        selected={selected}
        comparing={comparing}
        onChoose={choose}
        onCompare={setComparing}
        onSpecs={() => setSpecsOpen(true)}
      />
      <SpecsDrawer open={specsOpen} onClose={() => setSpecsOpen(false)} palette={selected} />

      {/* ---- Proposed homepage, top to bottom ---- */}
      <Hero />
      <CredibilityStrip />
      <DivisionsShowcase />
      <FeaturedProjects index="02" />
      <CadShowcase />
      <BlogPreview />
      <AchievementsPreview index="05" />
      <PartnersStrip index="06" />
      <ContactRoutes index="07" />
      <JoinCTA />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating theme switcher                                            */
/* ------------------------------------------------------------------ */

function Swatch({ hex, className }) {
  return <span aria-hidden="true" className={cn("h-3 w-3 rounded-full ring-1 ring-black/40", className)} style={{ background: hex }} />;
}

function ThemeBar({ selected, comparing, onChoose, onCompare, onSpecs }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[75] flex justify-center px-3 md:bottom-auto md:top-[92px]">
      <div
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-[4px] border border-white/15 bg-black/70 p-1 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md no-scrollbar"
        role="radiogroup"
        aria-label="Colour palette"
      >
        <span className="hidden items-center gap-1.5 px-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/60 lg:inline-flex">
          <Palette size={13} strokeWidth={1.5} aria-hidden="true" /> Palette
        </span>
        {PALETTES.map((p, i) => {
          const on = p.id === selected.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChoose(p.id)}
              title={`${p.name} (${i + 1})`}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-[3px] px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] transition-colors",
                on ? "bg-white text-black" : "text-white/75 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="flex -space-x-1">
                <Swatch hex={p.tokens.hangar} />
                <Swatch hex={p.tokens.brass} />
                <Swatch hex={p.tokens.garuda} />
                <Swatch hex={p.tokens.thestral} />
              </span>
              <span className="whitespace-nowrap">
                <span className="opacity-60">{i + 1}</span> {p.name}
              </span>
            </button>
          );
        })}
        <span aria-hidden="true" className="mx-1 h-6 w-px shrink-0 bg-white/15" />
        <button
          type="button"
          aria-pressed={comparing}
          onPointerDown={() => onCompare(true)}
          onPointerUp={() => onCompare(false)}
          onPointerLeave={() => onCompare(false)}
          onKeyDown={(e) => (e.key === " " || e.key === "Enter") && onCompare(true)}
          onKeyUp={() => onCompare(false)}
          title="Hold (or hold C) to compare with the live palette"
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-[3px] px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] transition-colors",
            comparing ? "bg-white text-black" : "text-white/75 hover:bg-white/10 hover:text-white"
          )}
        >
          <Eye size={13} strokeWidth={1.5} aria-hidden="true" /> {comparing ? "Showing live" : "Hold: live"}
        </button>
        <button
          type="button"
          onClick={onSpecs}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <SwatchBook size={13} strokeWidth={1.5} aria-hidden="true" /> Specs
        </button>
      </div>
    </div>
  );
}

const ROLES = [
  ["hangar", "Primary background"],
  ["panel", "Surface / card"],
  ["panelhi", "Elevated surface"],
  ["ink", "Primary text"],
  ["inkdim", "Muted text"],
  ["border", "Border / hairline (ink 10%)"],
  ["linecyan", "Technical accent / grid"],
  ["brass", "Primary brand accent"],
  ["garuda", "Team Garuda accent"],
  ["thestral", "Team Thestral accent"],
  ["signal", "Status / alert"],
];

function SpecsDrawer({ open, onClose, palette }) {
  const t = palette.tokens;
  const report = useMemo(() => contrastReport(t), [t]);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          role="dialog"
          aria-label={`${palette.name} palette specification`}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-y-0 right-0 z-[86] flex w-full max-w-md flex-col overflow-y-auto border-l border-white/10 bg-[#0b0b0c]/95 p-6 text-white backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/50">Palette spec</p>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase text-white">{palette.name}</h2>
              <p className="mt-1 text-sm text-white/60">{palette.tagline}</p>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-[3px] p-2 text-white/70 hover:bg-white/10 hover:text-white">
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">{palette.summary}</p>

          <table className="mt-6 w-full text-left text-sm">
            <tbody>
              {ROLES.map(([k, label]) => {
                const hex = k === "border" ? blend(t.ink, t.hangar, 0.1) : t[k];
                return (
                  <tr key={k} className="border-b border-white/10">
                    <td className="py-2 pr-3">
                      <span className="block h-6 w-6 rounded-[3px] ring-1 ring-white/20" style={{ background: hex }} />
                    </td>
                    <td className="py-2 text-white/80">{label}</td>
                    <td className="py-2 text-right font-mono text-[0.8rem] uppercase text-white">
                      <button type="button" onClick={() => navigator.clipboard?.writeText(hex)} title="Copy" className="hover:underline">
                        {hex}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <p className="mt-8 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/50">WCAG contrast</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {report.map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-white/80">
                  <span className="inline-flex h-5 w-8 items-center justify-center rounded-[2px] text-[0.65rem] font-bold" style={{ background: r.bg, color: r.fg }}>
                    Aa
                  </span>
                  {r.label}
                </span>
                <span className="font-mono text-[0.78rem] tabular-nums text-white">
                  {r.ratio.toFixed(1)}:1{" "}
                  <span className={r.grade === "AAA" ? "text-emerald-300" : r.grade === "AA" ? "text-sky-300" : "text-amber-300"}>{r.grade}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-white/50">
            Keys: 1–{PALETTES.length} switch palette · hold C to compare with live. The palette is applied to this page only; production is unchanged.
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Proposed homepage sections (preview-only)                          */
/* ------------------------------------------------------------------ */

const FLAGSHIP = { garuda: "garuda-ddc-2026-fixed-wing", thestral: "thestral-aerothon-2026-quadrotor" };
const ACCENT = { garuda: "garuda", thestral: "thestral" };

function DivisionsShowcase() {
  return (
    <Section space="lg" rule>
      <SectionHeading
        index="01"
        label="Divisions"
        title="Two divisions, one hangar"
        lede="Each division runs its own design-build-fly cycle and competes nationally. Division colours carry through projects, results and articles."
      />
      <RevealGroup className="grid gap-5 lg:grid-cols-2">
        {DIVISIONS.map((d) => {
          const p = getProject(FLAGSHIP[d.id]);
          const a = ACCENT[d.id];
          const count = PROJECTS.filter((x) => x.team === d.name).length;
          return (
            <RevealItem key={d.id}>
              <Card interactive marks tone="panel" className="h-full overflow-hidden">
                <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[3px]", a === "garuda" ? "bg-garuda" : "bg-thestral")} />
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={cn("font-mono text-label uppercase", a === "garuda" ? "text-garuda" : "text-thestral")}>{d.kind}</p>
                      <h3 className="mt-3 text-display-md uppercase">{d.name}</h3>
                    </div>
                    <Badge>Since {d.since}</Badge>
                  </div>
                  <p className="mt-4 max-w-prose text-inkdim">{d.text}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-hairline pt-5">
                    {[
                      ["Flagship", p?.name],
                      ["Status", p?.status],
                      ["Airframes", String(count).padStart(2, "0")],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-mono text-micro uppercase text-inkdim">{k}</dt>
                        <dd className="mt-1 font-mono text-[0.8rem] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    to={p ? `/projects/${p.slug}` : "/projects"}
                    className={cn("label mt-6 inline-flex items-center gap-1.5 hover:text-ink", a === "garuda" ? "text-garuda" : "text-thestral")}
                  >
                    Explore {d.name} <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

function CadShowcase() {
  const p = getProject("thestral-aerothon-2026-quadrotor");
  return (
    <Section space="lg" rule>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            index="03"
            label="3D CAD"
            title="Inspect the airframes"
            lede="Every project page carries an interactive model: orbit, zoom, wireframe and fullscreen. Check how the viewport frames geometry in each palette."
            className="md:mb-0 md:flex-col md:items-start"
            action={
              <Button asChild variant="secondary">
                <Link to="/projects">
                  Browse the fleet <ArrowRight size={15} strokeWidth={1.5} />
                </Link>
              </Button>
            }
          />
        </div>
        <Reveal className="lg:col-span-8">{p && <CadViewer project={p} />}</Reveal>
      </div>
    </Section>
  );
}

// Clearly-marked sample content, only on this preview page.
const SAMPLE_POSTS = [
  {
    slug: "sample-1",
    title: "Why a high wing? Stability, payload and landing gear trade-offs",
    summary: "Sample card to judge typography and colour. Replace with real articles in src/content/blog/.",
    date: "2026-12-10",
    author: "Sample author",
    category: "Team Garuda",
    tags: [],
    cover: "/images/gallery/builds/garuda-fixed-wing-dusk-lg.webp",
    coverAlt: "Fixed-wing aircraft at dusk",
    readTime: 7,
  },
  {
    slug: "sample-2",
    title: "Marker-based precision landing on a companion computer",
    summary: "Sample card. How a downward camera and onboard vision line a quadrotor up over a target.",
    date: "2026-11-28",
    author: "Sample author",
    category: "Team Thestral",
    tags: [],
    cover: "/images/gallery/builds/thestral-quadrotor-aerothon-2026-lg.webp",
    coverAlt: "Quadrotor on grass",
    readTime: 6,
  },
  {
    slug: "sample-3",
    title: "Reynolds number for model aircraft, explained in one diagram",
    summary: "Sample card. Why small wings behave differently and how that changes airfoil choice.",
    date: "2026-11-14",
    author: "Sample author",
    category: "Aerodynamics",
    tags: [],
    cover: "/images/gallery/workshop/thestral-design-review-lg.webp",
    coverAlt: "Design review",
    readTime: 5,
  },
];

const SAMPLE_ARTICLE = `## Lift at low Reynolds numbers

Small UAV wings operate at Reynolds numbers between **100,000 and 500,000**, where laminar separation bubbles change how an airfoil behaves. This paragraph is sample body copy so you can judge long-form readability and line contrast in each palette.

> [!KEY]
> High-lift airfoils like the S1223 trade cruise efficiency for take-off performance.

| Airfoil | Typical use |
| --- | --- |
| S1223 | Heavy-lift, low speed |
| NACA 2412 | General-purpose trainer |`;

function BlogPreview() {
  const article = useMemo(() => renderMarkdown(SAMPLE_ARTICLE).html, []);
  return (
    <Section space="lg" tone="deep" rule>
      <SectionHeading
        index="04"
        label="Aero Blog"
        title="Latest from the blog"
        lede="Preview uses sample cards and a sample article excerpt to show long-form readability."
        action={<Badge dot="signal">Sample content</Badge>}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" onClickCapture={(e) => e.preventDefault()}>
        {SAMPLE_POSTS.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
      <Card tone="panel" className="mt-8 grid gap-8 p-6 md:p-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-ink">Reading view sample</p>
          <p className="mt-3 text-sm text-inkdim">Body size, line length, callout and table styles exactly as on an article page.</p>
        </div>
        <article className="article lg:col-span-8" dangerouslySetInnerHTML={{ __html: article }} />
      </Card>
    </Section>
  );
}
