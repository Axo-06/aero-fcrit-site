import { motion } from "motion/react";
import { EASE } from "../../lib/motion.js";
import { cn } from "../../lib/utils.js";

/**
 * Filter chips. options: [{ id, label, count? }]
 * The active pill slides between chips via a shared layoutId.
 */
export default function FilterBar({ options, value, onChange, label = "Filter", id = "filter" }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative shrink-0 rounded-[3px] border px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors duration-300",
              active ? "border-transparent text-hangardeep" : "border-hairline text-inkdim hover:border-hairlinestrong hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                aria-hidden="true"
                className="absolute inset-0 rounded-[3px] bg-specular-brass shadow-brass"
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
            <span className="relative z-[1] inline-flex items-center gap-2">
              {o.label}
              {typeof o.count === "number" && (
                <span className={cn("tabular", active ? "text-hangardeep/70" : "text-inkdim/60")}>
                  {String(o.count).padStart(2, "0")}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
