import { ROSTER } from "../../data/team.js";
import { PRIZE_HEADLINE, RECORD_STATS } from "../../data/achievements.js";
import { CountUp } from "../ui/CountUp.jsx";
import { Container } from "../ui/Container.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

// All figures are computed from the data files, so they stay true as you
// update the roster and competition record.
const STATS = [
  { value: ROSTER.length, label: "Active members", pad: 2 },
  { value: RECORD_STATS.air1, label: "First-place finishes", pad: 2 },
  // counts up in tenths of a lakh, e.g. 45 → "₹4.5L+"
  { value: Math.round(PRIZE_HEADLINE.lakh * 10), label: "Prize money won", raw: true },
  { value: RECORD_STATS.seasons, label: `Seasons competing, since ${RECORD_STATS.firstSeason}`, pad: 2 },
];

export default function CredibilityStrip() {
  return (
    <section aria-label="Club in numbers" className="relative border-y border-hairline bg-hangardeep/70">
      <Container>
        <RevealGroup as="dl" step={0.08} className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <RevealItem
              key={s.label}
              className={[
                "relative flex flex-col-reverse px-1 py-8 sm:px-6 md:py-10",
                i % 2 === 1 ? "border-l border-hairline pl-5" : "",
                i >= 2 ? "border-t border-hairline lg:border-t-0" : "",
                i === 2 ? "lg:border-l lg:pl-6" : "",
              ].join(" ")}
            >
              <dt className="label mt-3 block">{s.label}</dt>
              <dd className="font-display text-display-lg font-bold leading-none text-ink tabular">
                <CountUp
                  end={s.value}
                  pad={s.pad}
                  format={s.raw ? (v) => (v === Math.round(PRIZE_HEADLINE.lakh * 10) ? PRIZE_HEADLINE.text : `₹${(v / 10).toFixed(1)}L`) : undefined}
                />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
