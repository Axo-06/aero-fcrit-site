import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DIVISIONS, INSPECTOR } from "../../data/site.js";
import { getProject } from "../../data/projects.js";
import { EASE } from "../../lib/motion.js";
import { cn } from "../../lib/utils.js";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { Reveal } from "../ui/Reveal.jsx";

const specOf = (project, key) => project?.specs?.find(([k]) => k === key)?.[1] || "—";

// "1.8 m" → 1.8 · "470 mm" → 0.47 · "1.99 kg (SLS frame)" → 1.99 · "15 min hover" → 15
function toNumber(v) {
  const m = /([\d.]+)\s*(mm|cm|m|kg|g|min)?/i.exec(String(v));
  if (!m) return null;
  const n = parseFloat(m[1]);
  const u = (m[2] || "").toLowerCase();
  if (u === "mm") return n / 1000;
  if (u === "cm") return n / 100;
  if (u === "g") return n / 1000;
  return n;
}

const DIV = DIVISIONS.map((d) => {
  const cfg = INSPECTOR[d.id];
  const project = getProject(cfg.flagship);
  return { ...d, ...cfg, project };
});

export default function DivisionInspector({ index = "03" }) {
  const [params] = useSearchParams();
  const fromUrl = DIV.find((d) => d.id === params.get("division"))?.id;
  const [active, setActive] = useState(fromUrl || DIV[0].id);
  // /?division=thestral#divisions (used by the command palette) selects a division
  useEffect(() => {
    if (fromUrl) setActive(fromUrl);
  }, [fromUrl]);
  const refs = useRef([]);
  const div = DIV.find((d) => d.id === active);

  const onKeyDown = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const j = (i + (e.key === "ArrowRight" ? 1 : -1) + DIV.length) % DIV.length;
    setActive(DIV[j].id);
    refs.current[j]?.focus();
  };

  return (
    <Section space="lg" rule id="divisions">
      <SectionHeading
        index={index}
        label="Airframe inspector"
        title="Two divisions, one hangar"
        lede="Switch between the divisions to compare their flagship airframes: fixed-wing endurance against multirotor precision."
      />

      <Reveal>
        <div className="relative overflow-hidden rounded-[4px] border border-hairline bg-hangardeep shadow-gloss-lg">
          <div aria-hidden="true" className="bg-blueprint-fine pointer-events-none absolute inset-0 opacity-60 mask-fade-y" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-vignette" />
          <CornerMarks inset={12} />

          {/* Switcher */}
          <div className="relative flex flex-col gap-4 border-b border-hairline p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div role="tablist" aria-label="Division" className="grid grid-cols-2 gap-1 rounded-[3px] border border-hairline bg-hangar/60 p-1 sm:inline-grid">
              {DIV.map((d, i) => {
                const on = d.id === active;
                return (
                  <button
                    key={d.id}
                    ref={(el) => (refs.current[i] = el)}
                    id={`div-tab-${d.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="div-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(d.id)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={cn(
                      "relative rounded-[2px] px-4 py-2.5 text-left transition-colors duration-300 sm:min-w-[12rem]",
                      on ? "text-hangardeep" : "text-inkdim hover:text-ink"
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="div-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[2px] bg-specular-brass shadow-brass"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                    <span className="relative z-[1] block font-display text-lg font-bold uppercase leading-none">{d.name}</span>
                    <span className={cn("relative z-[1] mt-1 block font-mono text-micro uppercase", on ? "text-hangardeep/70" : "text-inkdim/70")}>
                      {d.kind}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-micro uppercase text-inkdim" aria-live="polite">
              <span className="text-linecyan">SYS</span> · {div.role} · <span className="text-ink">since {div.since}</span>
            </p>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={div.id}
              id="div-panel"
              role="tabpanel"
              aria-labelledby={`div-tab-${div.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
            >
              {/* Left: glyph + mission */}
              <div className="lg:col-span-4">
                <div className="relative aspect-square max-w-[16rem] rounded-full border border-hairline">
                  <Reticle />
                  {div.id === "garuda" ? <FixedWingGlyph /> : <QuadGlyph />}
                </div>
                <p className="mt-6 text-[0.98rem] leading-relaxed text-inkdim">{div.mission}</p>
                {div.project && (
                  <Link
                    to={`/projects/${div.project.slug}`}
                    className="group label mt-5 inline-flex items-center gap-1.5 text-ink hover:text-brass"
                  >
                    Flagship: {div.project.name}
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 ease-aero group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>

              {/* Middle: comparison readouts */}
              <div className="lg:col-span-4">
                <p className="label mb-4 text-ink">Readouts</p>
                <ul className="space-y-5">
                  {INSPECTOR.compare.map((m) => {
                    const values = DIV.map((d) => ({ id: d.id, raw: specOf(d.project, m.spec[d.id]) }));
                    const nums = values.map((v) => toNumber(v.raw) || 0);
                    const max = Math.max(...nums, 1e-6);
                    const mine = values.find((v) => v.id === div.id);
                    return (
                      <li key={m.id}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-mono text-micro uppercase text-inkdim">{m.label}</span>
                          <span className="font-display text-display-sm uppercase text-ink tabular">{mine.raw.replace(/\s*\(.*\)$/, "")}</span>
                        </div>
                        <div className="mt-2 space-y-1.5" aria-hidden="true">
                          {values.map((v, i) => (
                            <div key={v.id} className="flex items-center gap-2">
                              <span className={cn("w-14 font-mono text-[0.6rem] uppercase", v.id === div.id ? "text-ink" : "text-inkdim/60")}>
                                {DIV[i].name.replace("Team ", "")}
                              </span>
                              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                                <motion.span
                                  className={cn("absolute inset-y-0 left-0 rounded-full", v.id === div.id ? "bg-linecyan" : "bg-white/15")}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(nums[i] / max) * 100}%` }}
                                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.08 }}
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: system architecture */}
              <div className="lg:col-span-4">
                <p className="label mb-4 text-ink">System architecture</p>
                <dl className="border-t border-hairline">
                  {div.systems.map((k, i) => (
                    <motion.div
                      key={k}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.08 * i }}
                      className="grid grid-cols-[minmax(6.5rem,38%)_1fr] gap-3 border-b border-hairline py-3"
                    >
                      <dt className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-linecyan/90">{k}</dt>
                      <dd className="font-mono text-[0.78rem] leading-snug text-ink">{specOf(div.project, k)}</dd>
                    </motion.div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}

function Reticle() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-linecyan/40" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="100" cy="100" r="70" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="40" strokeWidth="0.5" />
      <path d="M100 0v18M100 182v18M0 100h18M182 100h18" strokeWidth="0.8" />
      <motion.g
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
        style={{ originX: "100px", originY: "100px" }}
      >
        <path d="M100 100 L100 12" strokeWidth="0.8" className="text-linecyan" stroke="currentColor" opacity="0.7" />
      </motion.g>
    </svg>
  );
}

function FixedWingGlyph() {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="absolute inset-[14%] text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <path d="M100 22c5 6 7 18 7 36v86c0 10-3 22-7 30-4-8-7-20-7-30V58c0-18 2-30 7-36z" />
      <path d="M107 72l84 8v12l-84 8M93 72l-84 8v12l84 8" />
      <path d="M106 150l34 5v8l-34 3M94 150l-34 5v8l34 3" />
      <path d="M84 20c10-3 22-3 32 0" className="text-linecyan" stroke="currentColor" />
    </motion.svg>
  );
}

function QuadGlyph() {
  const arms = [45, 135, 225, 315];
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="absolute inset-[14%] text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <rect x="84" y="80" width="32" height="40" rx="4" />
      {arms.map((a) => {
        const r = (a * Math.PI) / 180;
        const x = 100 + Math.cos(r) * 62;
        const y = 100 + Math.sin(r) * 62;
        return (
          <g key={a}>
            <path d={`M${100 + Math.cos(r) * 18} ${100 + Math.sin(r) * 18}L${x} ${y}`} />
            <circle cx={x} cy={y} r="6" />
            <circle cx={x} cy={y} r="26" strokeDasharray="3 3" className="text-linecyan" stroke="currentColor" strokeWidth="0.9" />
          </g>
        );
      })}
    </motion.svg>
  );
}
