import { motion } from "motion/react";
import { EASE } from "../../lib/motion.js";

/** Short crossfade + 6px shift between routes. */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: EASE } }}
    >
      {children}
    </motion.div>
  );
}
