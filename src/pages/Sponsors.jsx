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
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";
import SponsorLogos from "../components/sections/SponsorLogos.jsx";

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

      <Section space="md" rule>
        <SectionHeading
          index="01"
          label="Current partners"
          title="Supported by"
          lede="Companies that have backed our teams with components, software, manufacturing and funding."
          action={<p className="label tabular">{String(SPONSORS.length).padStart(2, "0")} partners</p>}
        />
        <Reveal>
          <SponsorLogos size="lg" className="border border-hairline" />
        </Reveal>
      </Section>

      <Section space="md" rule>
        <SectionHeading index="02" label="Tiers" title="Partnership tiers" />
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

    </>
  );
}
