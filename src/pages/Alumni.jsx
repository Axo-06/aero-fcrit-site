import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ALUMNI, HAS_ALUMNI } from "../lib/alumni.js";
import { renderMarkdown } from "../lib/markdown.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import Person from "../components/alumni/Person.jsx";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section } from "../components/ui/Section.jsx";
import NotFound from "./NotFound.jsx";

export default function Alumni() {
  usePageMeta({ title: "Alumni", description: "Where Aero FCRIT members went next, in their own words.", path: "/alumni" });
  if (!HAS_ALUMNI) return <NotFound />;
  return (
    <>
      <PageHeader index="09" label="Alumni" title="From our hangar" lede="Where our members went next, and what they took with them." />
      <Section space="md">
        <div className="mx-auto max-w-4xl space-y-6">
          {ALUMNI.map((a) => (
            <Card key={a.slug} id={a.slug} tone="panel" className="p-6 md:p-10">
              <figure>
                <blockquote className="text-lede text-ink">“{a.quote}”</blockquote>
                <div className="mt-6">
                  <Person person={a} />
                </div>
              </figure>
              {a.body && (
                <details className="mt-6 border-t border-hairline pt-4">
                  <summary className="label cursor-pointer text-ink">Read the story</summary>
                  <div className="article mt-4" dangerouslySetInnerHTML={{ __html: renderMarkdown(a.body).html }} />
                </details>
              )}
              {a.linkedin?.startsWith("https://") && (
                <a href={a.linkedin} target="_blank" rel="noreferrer" className="label mt-5 inline-flex items-center gap-1 hover:text-ink">
                  LinkedIn <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </Card>
          ))}
          <div className="flex flex-wrap items-center gap-4 pt-6">
            <p className="mr-2 text-ink">Want to be part of the next chapter?</p>
            <Button asChild>
              <Link to="/contact?type=general">Join the club</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/alumni/share">Alumni: share your story</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
