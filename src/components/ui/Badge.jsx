import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[2px] border font-mono text-micro uppercase leading-none whitespace-nowrap",
  {
    variants: {
      tone: {
        default: "border-hairlinestrong bg-white/[0.03] text-inkdim",
        cyan: "border-linecyan/30 bg-linecyan/[0.07] text-linecyan",
        brass: "border-brass/35 bg-brass/[0.08] text-brass",
        garuda: "border-garuda/35 bg-garuda/[0.08] text-garuda",
        thestral: "border-thestral/35 bg-thestral/[0.08] text-thestral",
        solid: "border-transparent bg-brass text-hangardeep",
      },
      size: { sm: "px-2 py-1", md: "px-2.5 py-1.5" },
    },
    defaultVariants: { tone: "default", size: "md" },
  }
);

/** Mono chip. `dot` adds a status dot (signal = live/alert). */
export function Badge({ className, tone, size, dot, children, ...props }) {
  return (
    <span className={cn(badgeVariants({ tone, size }), className)} {...props}>
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            dot === "signal" ? "bg-signal animate-status-pulse" : dot === "cyan" ? "bg-linecyan" : "bg-brass"
          )}
        />
      )}
      {children}
    </span>
  );
}
