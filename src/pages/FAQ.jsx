import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { FAQ as QUESTIONS } from "../data/content.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Section } from "../components/ui/Section.jsx";

export default function FAQ() {
  usePageMeta({ title: "FAQ", description: "Joining, time commitment, fees and sponsorship: common questions about Aero FCRIT.", path: "/faq" });
  const [open, setOpen] = useState(0);

  return (
    <>
      <PageHeader index="09" label="FAQ" title="Good to know" lede="Common questions about joining, time commitment and sponsorship." />
      <Section space="md">
        <div className="mx-auto max-w-3xl border-t border-hairline">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <div key={item.q} className="border-b border-hairline">
                <h2>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    id={`${id}-btn`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex gap-5">
                      <span className="mt-1.5 font-mono text-micro text-linecyan">{String(i + 1).padStart(2, "0")}</span>
                      <span className={`font-display text-display-sm font-bold uppercase transition-colors duration-300 ${isOpen ? "text-brass" : "text-ink group-hover:text-brass/90"}`}>
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-hairlinestrong text-inkdim"
                    >
                      <Plus size={16} strokeWidth={1.5} />
                    </motion.span>
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={`${id}-btn`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-prose pb-7 pl-10 text-inkdim">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <div className="flex flex-col items-start gap-4 pt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-inkdim">Still have a question?</p>
            <Button asChild variant="secondary">
              <Link to="/contact?type=general">Contact the team</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
