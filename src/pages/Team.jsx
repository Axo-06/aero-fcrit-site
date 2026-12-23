import { useMemo, useState } from "react";
import { divisionBg, divisionText } from "../lib/division.js";
import { AnimatePresence, motion } from "motion/react";
import { DIVISION_ORDER, LEADERSHIP, MEMBERS, ROSTER, TEAMS } from "../data/team.js";
import { DIVISIONS, FACULTY } from "../data/site.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";
import { Card } from "../components/ui/Card.jsx";
import { SmartImage } from "../components/ui/SmartImage.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";

const initials = (n) => n.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("");

function Portrait({ member, small = false }) {
  // IMAGE: /images/team/<firstname-lastname>.webp (800x1000)
  const photo = (
    <div className="relative aspect-4/5 overflow-hidden bg-panel">
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-blueprint-fine">
        <span className={`font-display font-extrabold text-brass/70 ${small ? "text-3xl" : "text-5xl"}`}>{initials(member.name)}</span>
      </div>
      <SmartImage
        fill
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        width={800}
        height={1000}
        className="bg-transparent"
        fallback="none"
        sizes={small ? "(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw" : "(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"}
        imgClassName="grayscale-35 transition-[filter,transform] duration-700 ease-aero group-hover:grayscale-0 group-hover:scale-[1.03]"
      />
    </div>
  );

  // Members without a link keep a plain, unclickable photo
  if (!member.linkedin) return photo;
  return (
    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn (opens in a new tab)`} className="relative z-10 block">
      {photo}
    </a>
  );
}

const headOf = (m, d) => m.role.includes(`${d} Head`);
// Everyone listed under a sub-team: its members plus the division heads
const CREW = ROSTER.filter((m) => MEMBERS.includes(m) || DIVISION_ORDER.some((d) => headOf(m, d)));

export default function Team() {
  usePageMeta({
    title: "Team",
    description: "Faculty advisors, leadership and sub-teams of Aero FCRIT: Team Garuda (fixed-wing) and Team Thestral (multirotor).",
    path: "/team",
  });
  const [team, setTeam] = useState("all");

  const options = [
    { id: "all", label: "Both teams", count: CREW.length },
    ...TEAMS.map((t) => ({ id: t, label: t, count: CREW.filter((m) => m.team === t).length })),
  ];

  const groups = useMemo(() => {
    const list = team === "all" ? CREW : CREW.filter((m) => m.team === team);
    return DIVISION_ORDER.map((d) => ({ division: d, people: [...list.filter((m) => headOf(m, d)), ...list.filter((m) => MEMBERS.includes(m) && m.division === d)] })).filter((g) => g.people.length);
  }, [team]);

  return (
    <>
      <PageHeader
        index="03"
        label="Team"
        title="The engineers"
        lede={`${ROSTER.length} students across two divisions, working through five sub-teams under faculty guidance.`}
      />

      {/* Faculty + divisions */}
      <Section space="md">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map((f) => (
            <Card key={f.name} tone="deep" className="p-6">
              <p className="font-mono text-micro uppercase text-linecyan">{f.role}</p>
              <h2 className="mt-3 text-display-sm uppercase">{f.name}</h2>
              <p className="mt-2 text-sm text-inkdim">{f.dept}</p>
            </Card>
          ))}
          {DIVISIONS.map((d) => (
            <Card key={d.id} tone="panel" className="overflow-hidden p-6">
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[2px] ${divisionBg(d.id)}`} />
              <p className={`font-mono text-micro uppercase ${divisionText(d.id)}`}>{d.kind} · since {d.since}</p>
              <h2 className="mt-3 text-display-sm uppercase">{d.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-inkdim">{d.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section space="md" rule>
        <SectionHeading index="01" label="Leadership" title="Captains & leads" />
        <RevealGroup step={0.05} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {LEADERSHIP.map((m) => (
            <RevealItem key={m.name}>
              <Card tone="bare" interactive marks className="overflow-hidden">
                <Portrait member={m} />
                <div className="p-4">
                  <h3 className="font-display text-xl font-bold uppercase leading-tight">{m.name}</h3>
                  <p className="mt-1.5 text-[0.82rem] leading-snug text-inkdim">{m.role}</p>
                  <p className={`mt-3 font-mono text-micro uppercase ${divisionText(m.team)}`}>{m.team}</p>
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Sub-teams */}
      <Section space="md" tone="deep" rule>
        <SectionHeading
          index="02"
          label="Sub-teams"
          title="Who builds what"
          action={<FilterBar id="team" label="Filter by team" options={options} value={team} onChange={setTeam} />}
        />
        <motion.div layout className="space-y-14" transition={{ layout: { duration: 0.6, ease: EASE } }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {groups.map((g) => (
              <motion.section
                layout
                key={g.division}
                aria-labelledby={`div-${g.division}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <div className="mb-5 flex items-baseline justify-between border-b border-hairline pb-4">
                  <h3 id={`div-${g.division}`} className="text-display-sm uppercase">{g.division}</h3>
                  <span className="font-mono text-micro text-inkdim tabular">
                    {String(g.people.length).padStart(2, "0")} {g.people.length === 1 ? "member" : "members"}
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
                  {g.people.map((m) => (
                    <motion.li layout key={m.name} transition={{ layout: { duration: 0.6, ease: EASE } }}>
                      <Card tone="bare" interactive className="overflow-hidden">
                        <Portrait member={m} small />
                        <div className="p-3">
                          <p className="text-[0.92rem] font-medium leading-snug text-ink">{m.name}</p>
                          <p className={`mt-1 font-mono text-micro uppercase ${divisionText(m.team, "text-inkdim")}`}>{headOf(m, g.division) ? "Head · " : ""}{m.team.replace("Team ", "")}</p>
                        </div>
                      </Card>
                    </motion.li>
                  ))}
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>

      <JoinCTA />
    </>
  );
}
