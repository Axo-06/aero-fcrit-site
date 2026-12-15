import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { SPONSORS, SPONSOR_DECK, SPONSOR_TIERS } from "../../data/content.js";
import { cn } from "../../lib/utils.js";
import { Button } from "../ui/Button.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";

/** Home: current partners (logo wall), deck download and the three sponsorship tiers. */
export default function PartnersStrip({ index = "06" }) {
  return (
    <Section space="lg" rule>
      <SectionHeading
        index={index}
        label="Partners"
        title="Backed by industry"
        lede="Partners who have supplied components, software and funding to our competition seasons."
        action={
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/contact?type=sponsorship">
                Become a sponsor <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={SPONSOR_DECK} download>
                <Download size={14} strokeWidth={1.5} /> Deck (PDF)
              </a>
            </Button>
          </div>
        }
      />
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-4">
        {SPONSORS.map((s) => (
          <li key={s.name} className="flex h-28 items-center justify-center bg-hangar p-6">
            <img src={s.logo} alt={s.name} loading="lazy" className="max-h-12 max-w-[70%] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {SPONSOR_TIERS.map((t) => (
          <Link
            key={t.name}
            to={`/contact?type=sponsorship&tier=${encodeURIComponent(t.name)}`}
            className={cn(
              "group flex items-center justify-between rounded-[4px] border px-5 py-4 transition-colors",
              t.featured ? "border-brass/50 bg-brass/[0.06]" : "border-hairline hover:border-hairlinestrong"
            )}
          >
            <span>
              <span className="block font-display text-lg font-bold uppercase text-ink">{t.name}</span>
              <span className="font-mono text-micro uppercase text-inkdim">{t.range}</span>
            </span>
            <ArrowUpRight size={16} strokeWidth={1.5} className="text-inkdim transition-colors group-hover:text-brass" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </Section>
  );
}
