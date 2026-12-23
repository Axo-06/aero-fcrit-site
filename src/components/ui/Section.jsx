import { motion } from "motion/react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
import { fadeUp, inView, maskUp, stagger } from "../../lib/motion.js";
import { Container } from "./Container.jsx";

const sectionVariants = cva("relative", {
  variants: {
    space: { sm: "py-14 md:py-18", md: "py-18 md:py-24", lg: "py-22 md:py-30" },
    tone: {
      none: "",
      deep: "bg-hangardeep",
      panel: "bg-panel/40",
    },
    rule: { true: "border-t border-hairline", false: "" },
  },
  defaultVariants: { space: "md", tone: "none", rule: false },
});

/** Page section with vertical rhythm. */
export function Section({ as: Comp = "section", className, space, tone, rule, children, container = true, ...props }) {
  return (
    <Comp className={cn(sectionVariants({ space, tone, rule }), className)} {...props}>
      {container ? <Container>{children}</Container> : children}
    </Comp>
  );
}

/** Section index label: "01 / MISSION" */
export function SectionIndex({ index, label, className }) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      {index && <span className="text-linecyan">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-6 bg-linecyan/40" />}
      <span>{label}</span>
    </p>
  );
}

/** Index + headline + optional lede, revealed on scroll. */
export function SectionHeading({ index, label, title, lede, align = "left", action, className, titleAs: T = "h2" }) {
  return (
    <motion.div
      {...inView}
      variants={stagger(0.08)}
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        <motion.div variants={fadeUp}>
          <SectionIndex index={index} label={label} className={cn(align === "center" && "justify-center")} />
        </motion.div>
        <div className="overflow-hidden pb-[0.06em]">
          <motion.div variants={maskUp}>
            <T className="mt-4 text-display-lg uppercase tracking-tight">{title}</T>
          </motion.div>
        </div>
        {lede && (
          <motion.p variants={fadeUp} className="mt-5 max-w-prose text-lede text-inkdim">
            {lede}
          </motion.p>
        )}
      </div>
      {action && <motion.div variants={fadeUp} className="shrink-0">{action}</motion.div>}
    </motion.div>
  );
}
