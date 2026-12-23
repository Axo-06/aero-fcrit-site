// Shared motion tokens. Purposeful, calm, never bouncy.
export const EASE = [0.22, 1, 0.36, 1];

export const DUR = { fast: 0.5, base: 0.7, slow: 0.9 };

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

/** Slides up from behind an overflow-hidden parent. */
export const maskUp = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: DUR.slow, ease: EASE } },
};

export const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR.base, ease: EASE } },
};

export const stagger = (step = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

// whileInView defaults: animate once, a little before fully in view
export const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };
