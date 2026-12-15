import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "../../data/site.js";
import { PROJECTS, getProject } from "../../data/projects.js";
import { RECORDS } from "../../data/achievements.js";
import { DIVISION_BG, DIVISION_TEXT } from "../../lib/division.js";
import { cn } from "../../lib/utils.js";
import { Badge } from "../ui/Badge.jsx";
import { Button } from "../ui/Button.jsx";
import { Card } from "../ui/Card.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

// Per division: its flagship airframe and the fleet filter it links to.
// Everything else (latest result, airframe count) is read from the data files.
const CONFIG = {
  garuda: { flagship: "garuda-ddc-2026-fixed-wing", category: "Fixed-Wing", recordTeam: "Garuda" },
  thestral: { flagship: "thestral-aerothon-2026-quadrotor", category: "Multirotor", recordTeam: "Thestral" },
};

/** Most recent competition result for a team, e.g. "AIR 1 · SAE AeroThon 2026". */
function latestResult(team) {
  for (const season of RECORDS) {
    const e = season.entries.find((x) => x.team === team);
    if (e) return { rank: e.rank.replace(/\s*\(.*\)$/, ""), event: `${e.title.replace(/\s*\(.*\)$/, "")} ${season.year}` };
  }
  return null;
}

/** Home: Team Garuda and Team Thestral side by side, with links into each division's fleet. */
export default function DivisionsShowcase({ index = "01" }) {
  return (
    <Section space="lg" rule id="divisions">
      <SectionHeading
        index={index}
        label="Divisions"
        title="Two divisions, one hangar"
        lede="Each division runs its own design, build and flight-test cycle and competes nationally."
        action={
          <Button asChild variant="secondary">
            <Link to="/about#divisions">
              About the divisions <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Button>
        }
      />
      <RevealGroup className="grid gap-5 lg:grid-cols-2">
        {DIVISIONS.map((d) => {
          const cfg = CONFIG[d.id];
          const flagship = getProject(cfg.flagship);
          const count = PROJECTS.filter((p) => p.category === cfg.category).length;
          const result = latestResult(cfg.recordTeam);
          const fleetUrl = `/projects?category=${cfg.category.toLowerCase()}`;
          return (
            <RevealItem key={d.id}>
              <Card tone="panel" marks className="flex h-full flex-col overflow-hidden">
                <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[3px]", DIVISION_BG[d.id])} />
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={cn("font-mono text-label uppercase", DIVISION_TEXT[d.id])}>{d.kind}</p>
                      <h3 className="mt-3 text-display-md uppercase">{d.name}</h3>
                    </div>
                    <Badge tone={d.id}>Since {d.since}</Badge>
                  </div>
                  <p className="mt-4 max-w-prose text-inkdim">{d.text}</p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-3">
                    <div>
                      <dt className="font-mono text-micro uppercase text-inkdim">Flagship</dt>
                      <dd className="mt-1 font-mono text-[0.8rem] text-ink">{flagship?.name || "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-micro uppercase text-inkdim">Latest result</dt>
                      <dd className="mt-1 font-mono text-[0.8rem] text-ink">
                        {result ? (
                          <>
                            <span className={DIVISION_TEXT[d.id]}>{result.rank}</span> · {result.event}
                          </>
                        ) : (
                          "—"
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-micro uppercase text-inkdim">Airframes</dt>
                      <dd className="mt-1 font-mono text-[0.8rem] text-ink tabular">{String(count).padStart(2, "0")}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
                    {flagship && (
                      <Link
                        to={`/projects/${flagship.slug}`}
                        className={cn("label group inline-flex items-center gap-1.5 hover:text-ink", DIVISION_TEXT[d.id])}
                      >
                        Flagship &amp; 3D model
                        <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 ease-aero group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    )}
                    <Link to={fleetUrl} className="label group inline-flex items-center gap-1.5 text-ink hover:text-brass">
                      All {d.name} airframes
                      <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 ease-aero group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
