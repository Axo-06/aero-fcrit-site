import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "../../data/projects.js";
import { Button } from "../ui/Button.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function FeaturedProjects({ index = "02" }) {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  return (
    <Section space="lg" tone="deep" rule>
      <SectionHeading
        index={index}
        label="The fleet"
        title="Airframes we've flown"
        lede="Competition aircraft and research platforms, each with a spec sheet and build record."
        action={
          <Button asChild variant="secondary">
            <Link to="/projects">
              All projects <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Button>
        }
      />
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <RevealItem key={p.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <ProjectCard project={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
