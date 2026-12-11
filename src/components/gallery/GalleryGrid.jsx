import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../../lib/motion.js";
import GalleryTile from "./GalleryTile.jsx";

// Rows are 1/24 of a column width (see .gallery-grid in index.css), so a tile
// spanning round(24·h/w) rows keeps the photo's aspect ratio without JS layout.
const rowSpan = (w, h) => Math.max(8, Math.min(44, Math.round((24 * h) / w)));

export default function GalleryGrid({ items, onOpen, scope = "g", dense = true }) {
  return (
    <div className="gallery-wrap">
      <motion.ul layout className="gallery-grid" data-dense={dense} transition={{ layout: { duration: 0.6, ease: EASE } }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25, ease: EASE } }}
              transition={{ duration: 0.6, ease: EASE, delay: Math.min(i, 8) * 0.03 }}
              className="gallery-cell"
              style={{ gridRowEnd: `span ${rowSpan(item.width, item.height)}` }}
            >
              <GalleryTile
                item={item}
                scope={scope}
                onOpen={onOpen}
                priority={i < 3}
                sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
