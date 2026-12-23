import { AnimatePresence, motion } from "motion/react";

/** Crossfades between icons with a soft blur whenever `id` changes. */
export function IconSwap({ id, children }) {
  return (
    <span aria-hidden="true" className="relative inline-grid place-items-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={id}
          className="inline-grid"
          initial={{ opacity: 0, scale: 0.7, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.7, filter: "blur(6px)" }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
