import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { divisionText } from "../lib/division.js";
import { PRIZE_HEADLINE, RECORDS, formatINR, parsePrize } from "../data/achievements.js";
import { useImageStatus } from "../lib/image.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Container } from "../components/ui/Container.jsx";
import { CountUp } from "../components/ui/CountUp.jsx";
import { Section } from "../components/ui/Section.jsx";

const TEAMS = [
  { id: "all", label: "Both teams" },
  { id: "Garuda", label: "Team Garuda" },
  { id: "Thestral", label: "Team Thestral" },
];

export default function Achievements() {
  usePageMeta({
    title: "Flight record",
    description: "National ranks, titles and prize money won by Aero FCRIT's Team Garuda and Team Thestral since 2020.",
    path: "/achievements",
  });
  const [team, setTeam] = useState("all");

  const years = useMemo(
    () =>
      RECORDS.map((y) => ({ year: y.year, entries: y.entries.filter((e) => team === "all" || e.team === team) })).filter(
        (y) => y.entries.length
      ),
    [team]
  );

  const stats = useMemo(() => {
    const all = years.flatMap((y) => y.entries);
    return [
      { label: "Results recorded", end: all.length, pad: 2 },
      { label: "Major victories", end: all.filter((e) => e.isMajorVictory).length, pad: 2 },
      team === "all"
        ? {
            label: "Prize money",
            end: Math.round(PRIZE_HEADLINE.lakh * 10),
            format: (v) => (v === Math.round(PRIZE_HEADLINE.lakh * 10) ? PRIZE_HEADLINE.text : `₹${(v / 10).toFixed(1)}L`),
          }
        : { label: "Prize money", end: all.reduce((s, e) => s + parsePrize(e.prize), 0), format: formatINR },
      { label: "Seasons", end: years.length, pad: 2 },
    ];
  }, [years, team]);

  return (
    <>
      <PageHeader
        index="04"
        label="Flight record"
        title={["National", "results"]}
        lede="A season-by-season record of ranks, titles and recognitions earned by Team Garuda (fixed-wing) and Team Thestral (multirotor)."
      />

      <section aria-label="Totals" className="border-b border-hairline bg-hangardeep/70">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label + team} className={`flex flex-col-reverse py-8 md:py-10 ${i % 2 ? "border-l border-hairline pl-5 sm:pl-6" : ""} ${i >= 2 ? "border-t border-hairline lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}>
                <dt className="label mt-3">{s.label}</dt>
                <dd className="font-display text-display-md font-bold text-ink tabular sm:text-display-lg">
                  <CountUp end={s.end} pad={s.pad} format={s.format} duration={1.1} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section space="md">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterBar id="record" label="Filter by team" options={TEAMS} value={team} onChange={setTeam} />
          <p className="label">Newest first</p>
        </div>

        <motion.ol layout className="relative" transition={{ layout: { duration: 0.6, ease: EASE } }}>
          {/* Spine */}
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-brass/60 via-linecyan/30 to-transparent md:left-[calc(9rem+7px)]" />
          <AnimatePresence mode="popLayout" initial={false}>
            {years.map((y) => (
              <motion.li
                layout
                key={y.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="relative grid grid-cols-1 gap-6 pb-14 pl-10 md:grid-cols-[9rem_1fr] md:gap-10 md:pl-0"
              >
                <div className="md:sticky md:top-28 md:self-start">
                  <span aria-hidden="true" className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-brass/70 bg-hangar md:left-[9rem]">
                    <span className="absolute inset-[4px] rounded-full bg-brass" />
                  </span>
                  <h2 className="font-display text-display-lg font-extrabold leading-none text-ink">{y.year}</h2>
                  <p className="mt-2 font-mono text-micro uppercase text-inkdim">
                    {y.entries.length} {y.entries.length === 1 ? "result" : "results"}
                  </p>
                </div>

                <ul className="min-w-0 space-y-3 md:pl-10">
                  {y.entries.map((e) => (
                    <ResultCard key={e.title + e.team + e.rank} entry={e} year={y.year} />
                  ))}
                </ul>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ol>
      </Section>
    </>
  );
}

/** One result. Shows its photo only if the file exists; otherwise the card stays plain. */
function ResultCard({ entry: e, year }) {
  const status = useImageStatus(e.image);
  const hasImg = status === "ok";
  return (
    <li className={`surface overflow-hidden rounded-[4px] ${e.isMajorVictory ? "border-brass/25" : ""}`}>
      <div className={hasImg ? "grid sm:grid-cols-[1fr_16rem]" : ""}>
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`font-mono text-micro uppercase ${divisionText(e.team)}`}>
              Team {e.team} <span className="text-inkdim">/ {e.category}</span>
            </p>
            <Badge tone={e.isMajorVictory ? "solid" : "default"} className="whitespace-normal">{e.rank}</Badge>
          </div>
          <h3 className="mt-3 text-display-sm uppercase leading-tight">{e.title}</h3>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-inkdim">{e.text}</p>
          {(e.prize || e.subRanks) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {e.prize && <Badge tone="brass">Prize {e.prize.replace(" INR", "")}</Badge>}
              {e.subRanks?.map((s) => (
                <Badge key={s} className="whitespace-normal leading-snug">{s}</Badge>
              ))}
            </div>
          )}
        </div>
        {hasImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative aspect-[3/2] border-t border-hairline sm:order-none sm:aspect-auto sm:min-h-[11rem] sm:border-l sm:border-t-0"
          >
            <img
              src={e.image}
              alt={`${e.title} ${year}, Team ${e.team}`}
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>
        )}
      </div>
    </li>
  );
}
