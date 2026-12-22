import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PROJECTS, getProject } from "../data/projects.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import GalleryGrid from "../components/gallery/GalleryGrid.jsx";
import Lightbox from "../components/gallery/Lightbox.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Container } from "../components/ui/Container.jsx";
import { SmartImage } from "../components/ui/SmartImage.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { Reveal } from "../components/ui/Reveal.jsx";
import CadViewer from "../components/cad/CadViewer.jsx";
import { divisionOf } from "../lib/division.js";
import { SpecValue, yearLabel } from "../components/ui/SpecValue.jsx";
import NotFound from "./NotFound.jsx";

const CATEGORY_TO_GALLERY = { "Fixed-Wing": "builds", Multirotor: "builds", VTOL: "builds" };

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [index, setIndex] = useState(null);

  usePageMeta({
    title: project ? project.name : "Project not found",
    description: project?.summary,
    path: `/projects/${slug}`,
    image: project?.cover,
  });

  if (!project) return <NotFound />;

  const i = PROJECTS.indexOf(project);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const items = project.gallery.map((g, n) => ({
    id: `${project.slug}-${n}`,
    category: CATEGORY_TO_GALLERY[project.category],
    year: project.year,
    ...g,
  }));

  return (
    <>
      <PageHeader index={project.category.toUpperCase()} label={project.team} title={project.name} lede={project.summary}>
        <div className="flex flex-wrap gap-2">
          <Badge tone={divisionOf(project.team) || "cyan"}>{project.team}</Badge>
          <Badge tone="cyan">{project.category}</Badge>
          <Badge dot={project.status === "Competition winner" ? "brass" : "cyan"}>{project.status}</Badge>
          <Badge>{yearLabel(project.year)}</Badge>
        </div>
      </PageHeader>

      <Section space="sm">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Card tone="bare" marks className="overflow-hidden">
              {/* IMAGE: /images/projects/<slug>/cover.webp (1600x1000) */}
              <SmartImage src={project.cover} alt={`${project.name}`} width={1600} height={1000} color={project.color} priority sizes="(min-width: 1024px) 58vw, 100vw" />
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <Card tone="panel" className="p-6 md:p-7">
              <div className="flex items-center justify-between">
                <p className="label text-ink">Spec sheet</p>
                <p className="font-mono text-micro uppercase text-inkdim">{project.year ? `Rev. ${project.year}` : "Rev. TBD"}</p>
              </div>
              <dl className="mt-5 border-t border-hairline">
                {project.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(7.5rem,40%)_1fr] gap-4 border-b border-hairline py-3">
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-linecyan/90">{k}</dt>
                    <dd className="font-mono text-[0.8rem] leading-snug text-ink">
                      <SpecValue value={v} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        </div>
      </Section>

      {project.components?.length > 0 && (
        <Section space="md" rule id="components">
          <Reveal>
            <p className="label text-ink">Component weights</p>
            <p className="mt-2 font-mono text-micro uppercase text-inkdim">Weight in g · distance from datum in mm · moment in kg·mm</p>
            <div className="mt-5 overflow-x-auto border border-hairline">
              <table className="w-full min-w-[40rem] border-collapse text-left font-mono text-[0.8rem] text-ink">
                <thead>
                  <tr className="border-b border-hairline text-[0.68rem] uppercase tracking-[0.12em] text-linecyan/90">
                    <th className="p-3 font-normal">Element</th>
                    <th className="p-3 font-normal">Specification</th>
                    <th className="p-3 text-right font-normal">Weight (g)</th>
                    <th className="p-3 text-right font-normal">Distance (mm)</th>
                    <th className="p-3 text-right font-normal">Moment (kg·mm)</th>
                  </tr>
                </thead>
                <tbody>
                  {project.components.map((c) => (
                    <tr key={c.element} className="border-b border-hairline last:border-0">
                      <td className="p-3">{c.element}</td>
                      <td className="p-3 text-inkdim">{c.spec}</td>
                      <td className="p-3 text-right">{c.weight}</td>
                      <td className="p-3 text-right">{c.distance}</td>
                      <td className="p-3 text-right">{c.moment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>
      )}

      <Section space="md" rule id="cad">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              index="01"
              label="CAD model"
              title="Inspect the airframe"
              lede={
                project.modelUrl
                  ? "Drag to rotate the design model in any direction: over the top, under the belly, nose to tail. Zoom, pan, switch to wireframe, or go fullscreen."
                  : "An interactive 3D model will appear here once the team publishes this airframe's CAD export."
              }
              className="md:mb-0 md:flex-col md:items-start"
            />
          </div>
          <Reveal className="lg:col-span-8">
            <CadViewer project={project} />
          </Reveal>
        </div>
      </Section>

      {project.description?.length > 0 && (
        <Section space="md" rule>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading index="02" label="Overview" title="About this airframe" className="md:mb-0" />
            </div>
            <Reveal className="lg:col-span-8">
              <div className="prose-aero max-w-prose text-[1.02rem]">
                {project.description.map((para, n) => (
                  <p key={n}>{para}</p>
                ))}
              </div>
              {project.highlights?.length > 0 && (
                <ul className="mt-8 grid gap-3 border-t border-hairline pt-6 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 font-mono text-[0.78rem] uppercase tracking-[0.08em] text-ink">
                      <Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </div>
        </Section>
      )}

      <Section space="md" rule>
        <SectionHeading index="03" label="Build log" title="Photos" lede="Select a photo to view it full screen." />
        <GalleryGrid items={items} onOpen={(it) => setIndex(items.findIndex((x) => x.id === it.id))} scope="p" dense={false} />
        <Lightbox items={items} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} scope="p" />
      </Section>

      <section className="border-t border-hairline">
        <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Button asChild variant="ghost">
            <Link to="/projects">
              <ArrowLeft size={15} strokeWidth={1.5} /> All projects
            </Link>
          </Button>
          <Link to={`/projects/${next.slug}`} className="group text-right">
            <span className="label">Next airframe</span>
            <span className="mt-1 flex items-center justify-end gap-2 font-display text-display-sm uppercase text-ink transition-colors group-hover:text-brass">
              {next.name} <ArrowRight size={18} strokeWidth={1.5} className="transition-transform duration-500 ease-aero group-hover:translate-x-1" />
            </span>
          </Link>
        </Container>
      </section>
    </>
  );
}
