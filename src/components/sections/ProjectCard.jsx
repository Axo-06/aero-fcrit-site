import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { divisionBg, divisionText } from "../../lib/division.js";
import { Badge } from "../ui/Badge.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";
import { SpecValue, yearLabel } from "../ui/SpecValue.jsx";

/** Fleet card: cover, name, category chip, mono spec line. */
export default function ProjectCard({ project, priority, className, large }) {
  const s = project.specLine || {};
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-hairline bg-panel/60 shadow-gloss transition-[transform,border-color,box-shadow] duration-500 ease-aero hover:-translate-y-[3px] hover:border-hairlinestrong hover:shadow-lift",
        className
      )}
    >
      <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 z-[3] h-[2px]", divisionBg(project.team))} />
      <div className="relative overflow-hidden">
        {/* IMAGE: /images/projects/<slug>/cover.webp (1600x1000) */}
        <SmartImage
          src={project.cover}
          alt={`${project.name} by ${project.team}`}
          width={1600}
          height={1000}
          color={project.color}
          priority={priority}
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          imgClassName="transition-transform duration-[1200ms] ease-aero group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-hangardeep/60 via-transparent to-transparent" />
        <CornerMarks hover inset={10} />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge tone="cyan" size="sm" className="bg-hangardeep/80 backdrop-blur-sm">{project.category}</Badge>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-5 md:p-6">
        <span className="sweep" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label text-[0.66rem]">
              <span className={divisionText(project.team)}>{project.team}</span> · {yearLabel(project.year)}
            </p>
            <h3 className={cn("mt-2 uppercase", large ? "text-display-md" : "text-display-sm")}>{project.name}</h3>
          </div>
          <ArrowUpRight size={20} strokeWidth={1.25} className="mt-1 shrink-0 text-inkdim transition-[transform,color] duration-500 ease-aero group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass" aria-hidden="true" />
        </div>
        <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-hairline pt-4 [margin-top:max(1.5rem,auto)]">
          {[
            ["Span", s.span],
            ["MTOW", s.mtow],
            ["Endur.", s.endurance],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-micro uppercase text-inkdim/80">{k}</dt>
              <dd className="mt-1 font-mono text-[0.78rem] text-ink tabular">
                <SpecValue value={v} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}
