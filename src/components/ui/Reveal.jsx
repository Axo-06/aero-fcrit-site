import { motion } from "motion/react";
import { fadeUp, inView, stagger } from "../../lib/motion.js";

/** Fade + 16px rise when scrolled into view (once). */
export function Reveal({ as = "div", delay = 0, className, children, ...props }) {
  const M = motion[as] || motion.div;
  return (
    <M
      {...inView}
      variants={{ hidden: fadeUp.hidden, show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay } } }}
      className={className}
      {...props}
    >
      {children}
    </M>
  );
}

/** Staggers its direct <RevealItem> children. */
export function RevealGroup({ as = "div", step = 0.08, delay = 0, className, children, ...props }) {
  const M = motion[as] || motion.div;
  return (
    <M {...inView} variants={stagger(step, delay)} className={className} {...props}>
      {children}
    </M>
  );
}

export function RevealItem({ as = "div", className, children, ...props }) {
  const M = motion[as] || motion.div;
  return (
    <M variants={fadeUp} className={className} {...props}>
      {children}
    </M>
  );
}
