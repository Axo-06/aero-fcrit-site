import { motion, useScroll } from "motion/react";

/** 1px brass progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[55] h-px origin-left bg-gradient-to-r from-linecyan via-brass to-brass"
    />
  );
}
