import { cn } from "../../lib/utils.js";

/** Max-width container on the 12-column grid. `as` lets you render any element. */
export function Container({ as: Comp = "div", className, wide = false, children, ...props }) {
  return (
    <Comp
      className={cn("mx-auto w-full px-5 sm:px-6 lg:px-8", wide ? "max-w-[1440px]" : "max-w-[1280px]", className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

/** 12-column grid helper */
export function Grid12({ className, children, ...props }) {
  return (
    <div className={cn("grid grid-cols-4 gap-x-4 gap-y-8 sm:grid-cols-8 sm:gap-x-6 lg:grid-cols-12", className)} {...props}>
      {children}
    </div>
  );
}
