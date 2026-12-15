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
              <Link to="/sponsors">All partners</Link>
            </Button>
            <Button asChild variant="ghost">
              <a href={SPONSOR_DECK} download>
                <Download size={14} strokeWidth={1.5} /> Deck (PDF)
              </a>
            </Button>
          </div>
        }
      />
      {/* Logo wall: each logo sits on a light plate so white-background JPEGs look intentional */}
      <Link
        to="/sponsors"
        aria-label={`All ${SPONSORS.length} partners on the sponsors page`}
        className="group block rounded-[4px] border border-hairline transition-colors duration-500 hover:border-hairlinestrong"
      >
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-hairline sm:grid-cols-4" >
          {SPONSORS.map((s) => (
            <li key={s.name} className="flex flex-col items-center justify-center gap-3 bg-hangar px-4 py-5 sm:px-6">
              <span className="flex h-16 w-full max-w-[11rem] items-center justify-center rounded-[3px] bg-[#f4f6f9] px-4 py-2 shadow-gloss">
                <img src={s.logo} alt={s.name} loading="lazy" decoding="async" className="max-h-11 max-w-full object-contain" />
              </span>
              <span className="text-center font-mono text-micro uppercase text-inkdim">{s.name}</span>
            </li>
          ))}
        </ul>
      </Link>
      <p className="mt-4 flex justify-end">
        <Link to="/sponsors" className="label group inline-flex items-center gap-1.5 text-ink hover:text-brass">
          All partners &amp; tiers
          <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 ease-aero group-hover:translate-x-0.5" />
        </Link>
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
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
