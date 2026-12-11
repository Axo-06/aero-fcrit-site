import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
import { CornerMarks } from "./CornerMarks.jsx";

export const cardVariants = cva("relative rounded-[4px] transition-[transform,box-shadow,border-color] duration-500 ease-aero", {
  variants: {
    tone: {
      panel: "surface",
      deep: "surface-deep",
      glass: "glass",
      bare: "border border-hairline",
    },
    interactive: {
      true: "group hover:-translate-y-[3px] hover:border-hairlinestrong hover:shadow-lift focus-within:border-hairlinestrong",
      false: "",
    },
  },
  defaultVariants: { tone: "panel", interactive: false },
});

/** Matte card with 1px gloss highlight. `marks` adds crosshair corners (on hover when interactive). */
export const Card = forwardRef(function Card({ className, tone, interactive, marks = false, children, ...props }, ref) {
  return (
    <div ref={ref} className={cn(cardVariants({ tone, interactive }), className)} {...props}>
      {marks && <CornerMarks hover={!!interactive} />}
      {children}
    </div>
  );
});
