import { SPONSORS } from "../../data/content.js";
import { cn } from "../../lib/utils.js";

/**
 * Partner logo grid. Each logo sits on a light plate so logos with white
 * backgrounds (JPEGs) or dark lettering stay crisp and readable on the dark theme.
 * size="lg" for the Sponsors page, "md" for the home page strip.
 * A sponsor with `href` (or `url`) in src/data/content.js becomes a link to their site.
 */
export default function SponsorLogos({ size = "md", className }) {
  const lg = size === "lg";
  return (
    <ul className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-hairline sm:grid-cols-4", className)}>
      {SPONSORS.map((s) => {
        const link = s.href || s.url;
        const plate = (
          <>
            <span
              className={cn(
                "flex w-full items-center justify-center rounded-[3px] bg-[#f4f6f9] shadow-gloss transition-transform duration-500 ease-aero group-hover:-translate-y-0.5",
                lg ? "h-24 max-w-[15rem] px-6 py-4 sm:h-28" : "h-16 max-w-[11rem] px-4 py-2"
              )}
            >
              <img
                src={s.logo}
                alt={s.name}
                loading="lazy"
                decoding="async"
                className={cn("max-w-full object-contain", lg ? "max-h-16 sm:max-h-20" : "max-h-11")}
              />
            </span>
            <span className="text-center font-mono text-micro uppercase text-inkdim group-hover:text-ink">{s.name}</span>
          </>
        );
        const cell = cn("group flex h-full flex-col items-center justify-center gap-3 bg-hangar", lg ? "px-4 py-7 sm:px-6 sm:py-9" : "px-4 py-5 sm:px-6");
        return (
          <li key={s.name}>
            {link ? (
              <a href={link} target="_blank" rel="noreferrer" className={cn(cell, "transition-colors hover:bg-panel")}>
                {plate}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <div className={cell}>{plate}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}