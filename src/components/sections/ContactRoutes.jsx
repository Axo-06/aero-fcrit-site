import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INQUIRY_TYPES } from "../../data/inquiries.js";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

/** Home: one tile per inquiry type, each opening /contact on the matching tab. */
export default function ContactRoutes({ index = "07" }) {
  return (
    <Section space="lg" tone="deep" rule>
      <SectionHeading index={index} label="Work with us" title="Pick your route in" lede="Each route opens the right form with the right fields." />
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INQUIRY_TYPES.map((t, i) => (
          <RevealItem key={t.id}>
            <Link
              to={`/contact?type=${t.id}`}
              className="group relative flex h-full flex-col rounded-[4px] border border-hairline bg-panel/60 p-6 shadow-gloss transition-[transform,border-color] duration-500 ease-aero hover:-translate-y-[3px] hover:border-hairlinestrong"
            >
              <span className="font-mono text-label text-linecyan">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-display-sm uppercase">{t.label}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-inkdim">{t.blurb}</p>
              <span className="label mt-6 inline-flex items-center gap-1.5 text-ink group-hover:text-brass">
                Start <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
