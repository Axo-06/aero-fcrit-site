import { cn } from "../../lib/utils.js";

/**
 * Crosshair corner marks. With `hover`, they fade in when an ancestor `.group` is hovered.
 */
export function CornerMarks({ hover = false, inset = 8, className }) {
  const base = cn(
    "corner-mark transition-[opacity,transform] duration-500 ease-aero",
    hover && "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
    className
  );
  const o = `${inset}px`;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
      <span className={cn(base, "border-l border-t")} style={{ left: o, top: o }} />
      <span className={cn(base, "border-r border-t")} style={{ right: o, top: o }} />
      <span className={cn(base, "border-b border-l")} style={{ left: o, bottom: o }} />
      <span className={cn(base, "border-b border-r")} style={{ right: o, bottom: o }} />
    </span>
  );
}
