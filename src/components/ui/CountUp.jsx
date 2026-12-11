import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { EASE } from "../../lib/motion.js";

/** Counts from 0 to `end` once, when scrolled into view. */
export function CountUp({ end, duration = 1.4, format = (v) => String(v), pad = 0, className }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? end : 0);

  useEffect(() => {
    if (!seen) return;
    if (reduce) return setValue(end);
    const controls = animate(0, end, { duration, ease: EASE, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [seen, end, duration, reduce]);

  const text = format(value);
  return (
    <span ref={ref} className={className} aria-label={format(end)}>
      <span aria-hidden="true">{pad ? String(text).padStart(pad, "0") : text}</span>
    </span>
  );
}
