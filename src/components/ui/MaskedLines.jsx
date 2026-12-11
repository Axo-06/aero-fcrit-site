import { motion } from "motion/react";
import { EASE } from "../../lib/motion.js";

/**
 * Masked line-by-line reveal. Pass an array of lines (strings or nodes).
 * Each line slides up from behind an overflow mask.
 */
export function MaskedLines({ lines, as: T = "h1", className, lineClassName, delay = 0.1, step = 0.09 }) {
  return (
    <T className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={lineClassName ?? "block will-transform"}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * step }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </T>
  );
}
