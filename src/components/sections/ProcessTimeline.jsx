import { motion } from "motion/react";
import { PROCESS } from "../../data/site.js";
import { EASE, inView } from "../../lib/motion.js";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

export default function ProcessTimeline({ index = "03" }) {
  return (
    <Section space="lg">
      <SectionHeading
        index={index}
        label="Process"
        title="Concept to flight test"
        lede="A four-stage loop we run for every airframe, with a design review gate between each stage."
      />
      <div className="relative">
        {/* Hairline that draws itself across (desktop) / down (mobile) */}
        <motion.span
          aria-hidden="true"
          {...inView}
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: EASE } } }}
          className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-gradient-to-r from-linecyan/60 via-linecyan/30 to-brass/60 md:block"
        />
        <motion.span
          aria-hidden="true"
          {...inView}
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.4, ease: EASE } } }}
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-linecyan/60 to-brass/60 md:hidden"
        />
        <RevealGroup as="ol" step={0.12} delay={0.2} className="grid gap-10 md:grid-cols-4 md:gap-6">
          {PROCESS.map((step, i) => (
            <RevealItem as="li" key={step.title} className="relative pl-10 md:pl-0 md:pt-12">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-linecyan/60 bg-hangar"
              >
                <span className={`h-[5px] w-[5px] rounded-full ${i === PROCESS.length - 1 ? "bg-brass" : "bg-linecyan"}`} />
              </span>
              <p className="font-mono text-micro uppercase text-linecyan">Stage {step.index}</p>
              <h3 className="mt-2 text-display-sm uppercase">{step.title}</h3>
              <p className="mt-3 max-w-[22rem] text-[0.94rem] leading-relaxed text-inkdim">{step.text}</p>
              {i < PROCESS.length - 1 && (
                <span aria-hidden="true" className="absolute right-0 top-[3px] hidden font-mono text-[0.6rem] text-inkdim/80 md:block">
                  → GATE
                </span>
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
