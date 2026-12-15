import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HIGHLIGHTS, PRIZE_HEADLINE, RECORD_STATS } from "../../data/achievements.js";
import { divisionText } from "../../lib/division.js";
import { Badge } from "../ui/Badge.jsx";
import { Button } from "../ui/Button.jsx";
import { Card } from "../ui/Card.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal.jsx";

export default function AchievementsPreview({ index = "05" }) {
  return (
    <Section space="lg">
      <SectionHeading
        index={index}
        label="Flight record"
        title="National results"
        lede={`${RECORD_STATS.entries} recorded results across ${RECORD_STATS.seasons} seasons at SAEISS DDC, ADDC, SAE AeroTHON and more, with ${PRIZE_HEADLINE.text} in prize money.`}
        action={
          <Button asChild variant="secondary">
            <Link to="/achievements">
              Full record <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Card tone="bare" marks className="overflow-hidden">
            {/* IMAGE: /images/achievements/2026-thestral-aerothon.webp (1200x800) */}
            <SmartImage
              src="/images/achievements/2026-thestral-aerothon.webp"
              alt="Team Thestral on stage after winning SAE AeroTHON 2026"
              width={1200}
              height={800}
              color="#4a5060"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="flex items-center justify-between gap-3 p-4">
              <p className="font-mono text-micro uppercase text-inkdim">SAE AeroTHON 2026 · Bengaluru</p>
              <Badge tone="solid" size="sm">AIR 1</Badge>
            </div>
          </Card>
        </Reveal>

        <RevealGroup as="ol" className="lg:col-span-7">
          {HIGHLIGHTS.map((h) => (
            <RevealItem as="li" key={h.year + h.title + h.team} className="group grid grid-cols-[4.5rem_1fr] gap-4 border-t border-hairline py-5 last:border-b sm:grid-cols-[5.5rem_1fr_auto] sm:items-baseline">
              <span className="font-mono text-label text-linecyan">{h.year}</span>
              <div>
                <h3 className="text-display-sm uppercase leading-tight">{h.title}</h3>
                <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-inkdim">
                  <span className={divisionText(h.team)}>Team {h.team}</span> · {h.category}
                </p>
              </div>
              <div className="col-start-2 flex flex-wrap gap-2 sm:col-start-3 sm:justify-end">
                <Badge tone="brass">{h.rank}</Badge>
                {h.prize && <Badge>{h.prize.replace(" INR", "")}</Badge>}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
