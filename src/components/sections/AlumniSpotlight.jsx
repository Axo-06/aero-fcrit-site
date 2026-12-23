import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ALUMNI } from "../../lib/alumni.js";
import Person from "../alumni/Person.jsx";
import { Button } from "../ui/Button.jsx";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";

/** Home page: what alumni say, leading straight into joining or sponsoring. */
export default function AlumniSpotlight({ index }) {
  const [lead, ...rest] = ALUMNI;
  return (
    <Section rule tone="deep">
      <SectionHeading
        index={index}
        label="Alumni"
        title="Built here, flying further"
        lede="Hear from the people who designed, broke and rebuilt aircraft in our hangar."
        action={
          <Button asChild variant="secondary">
            <Link to="/alumni">All alumni stories</Link>
          </Button>
        }
      />
      <Reveal>
        <Card tone="panel" marks className="p-7 md:p-12">
          <figure>
            <blockquote className="max-w-4xl text-display-sm leading-snug text-ink">“{lead.quote}”</blockquote>
            <div className="mt-8">
              <Person person={lead} />
            </div>
          </figure>
        </Card>
      </Reveal>
      {rest.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.slice(0, 2).map((a) => (
            <Card key={a.slug} tone="bare" className="p-6">
              <figure className="flex h-full flex-col justify-between gap-6">
                <blockquote className="text-ink">“{a.quote}”</blockquote>
                <Person person={a} />
              </figure>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <p className="mr-2 text-lede text-ink">Your story could start here.</p>
        <Button asChild>
          <Link to="/contact?type=general">
            Join the club <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to="/contact?type=sponsorship">Back the next batch</Link>
        </Button>
      </div>
    </Section>
  );
}
