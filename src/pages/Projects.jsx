import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/projects.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import ProjectCard from "../components/sections/ProjectCard.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";
import { Section } from "../components/ui/Section.jsx";

export default function Projects() {
  usePageMeta({
    title: "Fleet",
    description: "Fixed-wing aircraft and autonomous multirotors designed and flown by Aero FCRIT, with spec sheets.",
    path: "/projects",
  });
  // ?category=fixed-wing | multirotor (used by the division links on the home page)
  const [params, setParams] = useSearchParams();
  const toId = (c) => c.toLowerCase();
  const cat = PROJECT_CATEGORIES.find((c) => c !== "All" && toId(c) === params.get("category")) || "All";
  const setCat = (c) => {
    const next = new URLSearchParams(params);
    if (c === "All") next.delete("category");
    else next.set("category", toId(c));
    setParams(next, { replace: true });
  };
  const list = useMemo(() => (cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat)), [cat]);
  const options = PROJECT_CATEGORIES.map((c) => ({
    id: c,
    label: c,
    count: c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length,
  }));

  return (
    <>
      <PageHeader
        index="01"
        label="Projects / Fleet"
        title="The fleet"
        lede="Every airframe the club has designed, built and flown, from competition winners to design studies. Select one for its spec sheet and build photos."
      />
      <Section space="sm">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterBar id="projects" label="Filter projects by category" options={options} value={cat} onChange={setCat} />
          <p className="label tabular" aria-live="polite">
            Showing {String(list.length).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
          </p>
        </div>
        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" transition={{ layout: { duration: 0.6, ease: EASE } }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: i * 0.04 } }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25, ease: EASE } }}
              >
                <ProjectCard project={p} priority={i < 3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Section>
      <JoinCTA />
    </>
  );
}
