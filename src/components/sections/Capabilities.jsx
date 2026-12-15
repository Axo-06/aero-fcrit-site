import { CAPABILITIES } from "../../data/site.js";
import { Card } from "../ui/Card.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

const ICONS = {
  Design: (
    <path d="M4 28 L28 4 M4 4 h10 M4 4 v10 M28 28 h-10 M28 28 v-10 M10 22 l-3 3" />
  ),
  Build: <path d="M4 22 h24 M8 22 v-8 h16 v8 M12 14 v-6 h8 v6 M2 28 h28" />,
  "Flight Test": <path d="M2 24 C 10 24, 12 8, 30 6 M22 4 l8 2 -3 7 M2 28 h28" />,
  Research: <path d="M16 4 a12 12 0 1 0 0.01 0 M16 10 a6 6 0 1 0 0.01 0 M16 2 v6 M16 24 v6 M2 16 h6 M24 16 h6" />,
};

export default function Capabilities({ index = "01" }) {
  return (
    <Section space="lg">
      <SectionHeading
        index={index}
        label="Capabilities"
        title="From sketch to sortie"
        lede="Every airframe moves through the same disciplined loop. Students own each stage, from first sizing calculations to the last line of a flight log."
      />
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((c) => (
          <RevealItem key={c.title}>
            <Card interactive marks className="flex h-full flex-col p-6 md:p-7">
              <span className="sweep" aria-hidden="true" />
              <div className="flex items-start justify-between">
                <svg viewBox="0 0 32 32" className="h-8 w-8 text-linecyan" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                  {ICONS[c.title]}
                </svg>
                <span className="font-mono text-micro text-inkdim">{c.index}</span>
              </div>
              <h3 className="mt-10 text-display-sm uppercase">{c.title}</h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-inkdim">{c.text}</p>
              <ul className="mt-auto space-y-1.5 border-t border-hairline pt-5 [margin-top:max(2rem,auto)]">
                {c.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-inkdim">
                    <span aria-hidden="true" className="h-px w-3 bg-brass/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
