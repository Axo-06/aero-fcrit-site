import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NEWS, NEWS_CATEGORIES } from "../data/content.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import { Section } from "../components/ui/Section.jsx";

export default function News() {
  usePageMeta({ title: "News", description: "Latest results, builds and announcements from Aero FCRIT.", path: "/news" });
  const [cat, setCat] = useState("All");
  const items = cat === "All" ? NEWS : NEWS.filter((n) => n.category === cat);

  return (
    <>
      <PageHeader index="08" label="News" title="Latest updates" lede="Results, builds and announcements from the hangar." />
      <Section space="md">
        <div className="mx-auto max-w-4xl">
          <FilterBar id="news" label="Filter news" options={NEWS_CATEGORIES.map((c) => ({ id: c, label: c }))} value={cat} onChange={setCat} />
          <motion.ul layout className="mt-10 border-t border-hairline">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((n) => (
                <motion.li
                  layout
                  key={n.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="grid gap-3 border-b border-hairline py-7 sm:grid-cols-[8rem_1fr]"
                >
                  <div className="font-mono text-micro uppercase">
                    <p className="text-linecyan">{n.category}</p>
                    <p className="mt-1 text-inkdim">{n.date}</p>
                  </div>
                  <h2 className="text-display-sm uppercase leading-tight">{n.title}</h2>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {!items.length && <p className="label py-16 text-center">Nothing in this category yet</p>}
        </div>
      </Section>
    </>
  );
}
