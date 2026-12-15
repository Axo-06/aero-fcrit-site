import { DIVISIONS, FACULTY, PRINCIPLES, SITE } from "../data/site.js";
import { divisionBg, divisionText } from "../lib/division.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";
import { Card } from "../components/ui/Card.jsx";
import { SmartImage } from "../components/ui/SmartImage.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";

const MILESTONES = [
  { year: "2019", text: "Aero FCRIT established under the SAE India student chapter at FCRIT." },
  { year: "2019", text: "Team Garuda formed as the fixed-wing UAV division." },
  { year: "2020", text: "First national competition: SAEISS DDC." },
  { year: "2022", text: "Team Thestral formed as the multirotor UAV division." },
  { year: "2023", text: "Team Thestral wins AIR 1 at SAEISS ADDC in its debut season." },
  { year: "2026", text: "AIR 1 at SAE AeroTHON (Thestral) and SAEISS DDC (Garuda)." },
];

const OBJECTIVES = [
  ["Design, develop & fabricate", "Construct reliable UAVs and fixed-wing platforms in-house."],
  ["Apply rigorous engineering", "CAD, CFD, avionics, flight-control programming and structured flight testing."],
  ["Compete nationally", "Represent the institute at India's leading aerospace design competitions."],
  ["Build industry-ready leaders", "Leadership, project management, communication and ethical engineering practice."],
];

export default function About() {
  usePageMeta({
    title: "About",
    description: "Mission, history and faculty of Aero FCRIT, the SAE India student-chapter UAV club at FCRIT Vashi.",
    path: "/about",
  });

  return (
    <>
      <PageHeader
        index="06"
        label="About"
        title={["Mission &", "history"]}
        lede={`${SITE.name} brings engineering students together to design, fabricate, analyse and flight-test custom aircraft and drones, operating as an official SAE India student chapter since ${SITE.founded}.`}
      />

      <Section space="md">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Card tone="bare" marks className="overflow-hidden">
              {/* IMAGE: /images/about/about-01-{sm,md,lg}.webp (600/1200/2000 wide) */}
              <SmartImage src="/images/about/about-01-lg.webp" alt="Aero FCRIT members together outdoors" width={2000} height={1014} color="#1f1c18" sizes="(min-width: 1024px) 58vw, 100vw" />
            </Card>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-8">
            <h2 className="text-display-md uppercase">Who we are</h2>
            <div className="prose-aero mt-5">
              <p>
                Aero FCRIT is the aeromodelling and UAV design club at {SITE.institute}. We design, fabricate and fly
                everything from fixed-wing aircraft to custom multirotors.
              </p>
              <p>
                Our process spans aerodynamic configuration, stability analysis, flight-control tuning and hands-on
                prototyping. Founded to bridge classroom theory and real aerospace engineering, the club has grown into a
                national-level competition team.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section space="md" tone="deep" rule>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="01" label="Timeline" title="Milestones" className="md:mb-0" />
          </div>
          <RevealGroup as="ol" className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute bottom-2 left-[3.75rem] top-2 w-px bg-hairlinestrong" />
            {MILESTONES.map((m, i) => (
              <RevealItem as="li" key={i} className="relative grid grid-cols-[3.75rem_1fr] gap-6 py-4">
                <span className="font-mono text-label text-linecyan">{m.year}</span>
                <span className="relative pl-6 text-inkdim">
                  <span aria-hidden="true" className="absolute -left-[3px] top-[0.55em] h-[7px] w-[7px] rounded-full bg-brass" />
                  {m.text}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section space="md">
        <SectionHeading index="02" label="Mission" title="Core objectives" />
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map(([t, d], i) => (
            <RevealItem key={t}>
              <Card className="h-full p-6">
                <p className="font-mono text-micro text-linecyan">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-display-sm uppercase">{t}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-inkdim">{d}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section space="md" rule id="divisions">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading index="03" label="Divisions" title="Two specialised fleets" />
            <div className="grid gap-4 sm:grid-cols-2">
              {DIVISIONS.map((d) => (
                <Card key={d.id} tone="deep" className="overflow-hidden p-6">
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[2px] ${divisionBg(d.id)}`} />
                  <p className={`font-mono text-micro uppercase ${divisionText(d.id)}`}>{d.kind}</p>
                  <h3 className="mt-3 text-display-sm uppercase">{d.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-inkdim">{d.text}</p>
                </Card>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-5">
            <Card tone="bare" marks className="overflow-hidden">
              {/* IMAGE: /images/about/about-02-{sm,md,lg}.webp (600/1200/2000 wide) */}
              <SmartImage src="/images/about/about-02-lg.webp" alt="Aero FCRIT members outside the institute building" width={2000} height={1500} color="#8a8a86" sizes="(min-width: 1024px) 40vw, 100vw" />
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section space="md" tone="deep" rule>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="04" label="Faculty guidance" title="Advisors" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FACULTY.map((f) => (
              <Card key={f.name} className="p-6">
                <p className="font-mono text-micro uppercase text-linecyan">{f.role}</p>
                <h3 className="mt-3 text-display-sm uppercase">{f.name}</h3>
                <p className="mt-2 text-sm text-inkdim">{f.dept}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section space="md">
        <SectionHeading index="05" label="Principles" title="How we work" />
        <div className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <Card key={p.title} tone="glass" className="p-7">
              <h3 className="text-display-sm uppercase">{p.title}</h3>
              <p className="mt-3 text-inkdim">{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <JoinCTA />
    </>
  );
}
