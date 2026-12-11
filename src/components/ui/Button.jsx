import { forwardRef } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

export const buttonVariants = cva(
  "group relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-[3px] font-mono uppercase tracking-[0.14em] transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-aero disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Brass CTA with specular gradient
        primary: "bg-specular-brass text-hangardeep shadow-brass hover:brightness-[1.06] active:translate-y-px",
        // Glass / outline
        secondary:
          "glass text-ink hover:border-white/[0.16] hover:bg-panelhi/60 active:translate-y-px",
        ghost: "text-inkdim hover:text-ink hover:bg-white/[0.04]",
        link: "px-0 text-ink underline-offset-[6px] hover:text-brass hover:underline",
      },
      size: {
        sm: "h-9 px-3.5 text-[0.68rem]",
        md: "h-11 px-5 text-[0.72rem]",
        lg: "h-[52px] px-7 text-[0.75rem]",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

/**
 * <Button>Send</Button>
 * <Button asChild variant="secondary"><Link to="/gallery">Gallery</Link></Button>
 */
export const Button = forwardRef(function Button(
  { className, variant, size, asChild = false, sweep = true, children, ...props },
  ref
) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <Slottable>{children}</Slottable>
      {sweep && variant !== "link" && variant !== "ghost" && <span aria-hidden="true" className="sweep" />}
    </Comp>
  );
});
