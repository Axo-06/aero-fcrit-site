import { Link } from "react-router-dom";
import { Check, Download } from "lucide-react";
import { SPONSORS, SPONSOR_DECK, SPONSOR_TIERS } from "../data/content.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { cn } from "../lib/utils.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";

export default function Sponsors() {
  usePageMeta({
    title: "Sponsors",
    description: "Partner with Aero FCRIT: put your components and brand on national-winning UAVs. Sponsorship tiers and deck.",
    path: "/sponsors",
  });

  return (
    <>
      <PageHeader
        index="07"
        label="Partners"
        title={["Sponsor", "the fleet"]}
        lede="Support student-built aircraft that compete and win nationally. Partners get visibility on airframes, at events and across our channels."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/contact?type=sponsorship">Become a sponsor</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={SPONSOR_DECK} download>
              <Download size={15} strokeWidth={1.5} /> Sponsorship deck (PDF)
            </a>
          </Button>
        </div>
      </PageHeader>

      <Section space="md">
        <SectionHeading index="01" label="Tiers" title="Partnership tiers" />
        <RevealGroup className="grid items-start gap-4 lg:grid-cols-3">
          {SPONSOR_TIERS.map((t) => (
            <RevealItem key={t.name}>
              <Card tone={t.featured ? "panel" : "deep"} interactive marks className={cn("flex h-full flex-col p-7", t.featured && "border-brass/40 shadow-lift")}>
                <span className="sweep" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <p className="font-mono text-micro uppercase text-linecyan">{t.range}</p>
                  {t.featured && <Badge tone="solid" size="sm">Most impact</Badge>}
                </div>
                <h3 className="mt-5 text-display-md uppercase">{t.name}</h3>
                <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.94rem] text-inkdim">
                      <Check size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={t.featured ? "primary" : "secondary"} className="mt-8">
                  <Link to={`/contact?type=sponsorship&tier=${encodeURIComponent(t.name)}`}>Enquire</Link>
                </Button>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section space="md" tone="deep" rule>
        <SectionHeading index="02" label="Current partners" title="Supported by" />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-4">
          {(SPONSORS.length ? SPONSORS : Array.from({ length: 4 }, () => null)).map((s, i) => {
            if (!s) {
              return (
                <div key={i} className="flex h-32 items-center justify-center bg-hangardeep bg-blueprint-fine p-6">
                  <span className="font-mono text-micro uppercase text-inkdim/60">Your logo here</span>
                </div>
              );
            }

            const image = (
              <img src={s.logo} alt={s.name} className="max-h-12 w-auto opacity-80 transition-opacity hover:opacity-100" loading="lazy" />
            );
            const className = "flex h-32 items-center justify-center bg-hangardeep p-6 transition-colors hover:bg-panel";

            return s.href ? (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className={className}>
                {image}
              </a>
            ) : (
              <div key={s.name} className={className}>
                {image}
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
