import { forwardRef } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils.js";
import { SmartImage } from "../ui/SmartImage.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";

export const CATEGORY_LABEL = {
  builds: "Builds",
  "flight-tests": "Flight Tests",
  competitions: "Competitions",
  "team-events": "Team & Events",
  workshop: "Workshop",
};

/**
 * One gallery tile. The image wrapper carries `layoutId` so the lightbox can
 * grow out of it (shared-element transition).
 */
const GalleryTile = forwardRef(function GalleryTile({ item, scope = "g", onOpen, sizes, priority, className }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      data-gallery-id={`${scope}-${item.id}`}
      onClick={() => onOpen(item)}
      aria-label={`Open photo: ${item.caption}`}
      className={cn(
        "group relative block h-full w-full overflow-hidden rounded-[4px] border border-hairline bg-panel text-left shadow-gloss transition-[border-color,transform] duration-500 ease-aero hover:border-hairlinestrong",
        className
      )}
    >
      <motion.div layoutId={`${scope}-img-${item.id}`} className="absolute inset-0 overflow-hidden" transition={{ duration: 0.6 }}>
        <SmartImage
          fill
          src={item.thumb || item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          color={item.color}
          sizes={sizes}
          priority={priority}
          imgClassName="transition-transform duration-1200 ease-aero group-hover:scale-[1.03]"
        />
      </motion.div>

      {/* Specular + bottom scrim for caption legibility */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-specular" />
      <span
        aria-hidden="true"
        className="hover-reveal pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-hangardeep/90 via-hangardeep/40 to-transparent opacity-0 transition-opacity duration-500 ease-aero group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <CornerMarks hover inset={10} />

      <span className="hover-reveal absolute inset-x-0 bottom-0 z-3 translate-y-2 p-4 opacity-0 transition-[opacity,transform] duration-500 ease-aero group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="flex items-center gap-2 font-mono text-micro uppercase text-linecyan">
          {CATEGORY_LABEL[item.category] || item.category}
          {item.year && <span aria-hidden="true" className="h-px w-4 bg-linecyan/40" />}
          <span className="text-inkdim">{item.year}</span>
        </span>
        <span className="mt-1.5 block font-mono text-[0.78rem] leading-snug text-ink">{item.caption}</span>
      </span>
    </button>
  );
});

export default GalleryTile;
