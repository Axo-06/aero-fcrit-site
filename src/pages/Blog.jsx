import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, PenLine } from "lucide-react";
import { CATEGORIES, POSTS } from "../lib/blog.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import BlogCard from "../components/blog/BlogCard.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section } from "../components/ui/Section.jsx";

const ALL = "All";
const toId = (c) => c.toLowerCase().replace(/\s+/g, "-");

export default function Blog() {
  usePageMeta({
    title: "Aero Blog",
    description: "Articles on aerospace, aviation, UAV technology, aeromodelling and club life from Aero FCRIT.",
    path: "/blog",
  });

  const [params, setParams] = useSearchParams();
  const active = CATEGORIES.find((c) => toId(c) === params.get("category")) || ALL;

  const options = useMemo(
    () => [
      { id: ALL, label: "All", count: POSTS.length },
      ...CATEGORIES.map((c) => ({ id: c, label: c, count: POSTS.filter((p) => p.category === c).length })),
    ],
    []
  );

  const filtered = active === ALL ? POSTS : POSTS.filter((p) => p.category === active);
  const featured = active === ALL ? filtered.find((p) => p.featured) || filtered[0] : null;
  const rest = featured ? filtered.filter((p) => p !== featured) : filtered;

  const setCategory = (c) => {
    const next = new URLSearchParams(params);
    if (c === ALL) next.delete("category");
    else next.set("category", toId(c));
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHeader
        index="06"
        label="Aero Blog"
        title={["Notes from", "the hangar"]}
        lede="Aerospace, aviation and UAV engineering, explained by the students who design, build and fly them."
      />

      <Section space="md">
        {POSTS.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <FilterBar options={options} value={active} onChange={setCategory} label="Filter articles by category" id="blog" />
              <p className="label tabular" aria-live="polite">
                {String(filtered.length).padStart(2, "0")} {filtered.length === 1 ? "article" : "articles"}
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {featured && <BlogCard post={featured} feature priority className="mb-5" />}
                {rest.length > 0 && (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((p) => (
                      <BlogCard key={p.slug} post={p} />
                    ))}
                  </div>
                )}
                {filtered.length === 0 && (
                  <Card tone="deep" className="p-10 text-center">
                    <p className="label">No {active} articles yet</p>
                    <Button variant="secondary" className="mt-6" onClick={() => setCategory(ALL)}>
                      Show all articles
                    </Button>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </Section>
    </>
  );
}

function EmptyState() {
  return (
    <Card tone="deep" marks className="mx-auto max-w-2xl p-10 text-center md:p-14">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-linecyan/40 text-linecyan">
        <PenLine size={20} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-display-md uppercase">First articles are on the way</h2>
      <p className="mx-auto mt-3 max-w-md text-inkdim">
        The team is writing up aerodynamics explainers, build stories and competition notes. Check back soon.
      </p>
      <Button asChild variant="secondary" className="mt-8">
        <Link to="/projects">
          Explore the fleet <ArrowRight size={15} strokeWidth={1.5} />
        </Link>
      </Button>
    </Card>
  );
}
