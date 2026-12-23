import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EASE } from "../../lib/motion.js";
import { preload, variants } from "../../lib/image.js";
import { SmartImage } from "../ui/SmartImage.jsx";
import { CATEGORY_LABEL } from "./GalleryTile.jsx";

const FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
const SWIPE_PX = 60;

/**
 * In-house lightbox.
 *  - Shared-element open/close from the tile (layoutId) for the photo that was clicked
 *  - Prev/next buttons, ← → Esc, swipe on touch
 *  - Focus trap, focus restored to the tile of the current photo on close
 *  - Body scroll lock, aria-modal dialog, caption + "07 / 18" counter
 *  - Loads only the -lg variant; preloads neighbours
 *
 * Props: items, index (number | null), onIndexChange(i), onClose(), scope
 */
export default function Lightbox({ items, index, onIndexChange, onClose, scope = "g" }) {
  const open = index !== null && index !== undefined && items[index];
  return createPortal(
    <AnimatePresence>
      {open && <LightboxDialog key="lightbox" items={items} index={index} onIndexChange={onIndexChange} onClose={onClose} scope={scope} />}
    </AnimatePresence>,
    document.body
  );
}

function LightboxDialog({ items, index, onIndexChange, onClose, scope }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(typeof document !== "undefined" ? document.activeElement : null);
  const [originId] = useState(items[index].id); // only this photo morphs from/to its tile
  const [dir, setDir] = useState(0);
  const item = items[index];
  const total = items.length;
  const lg = variants(item.src).lg;
  const x = useMotionValue(0); // drives the edge nudge
  const atStart = index === 0;
  const atEnd = index === total - 1;

  const go = useCallback(
    (step) => {
      if (total < 2) return;
      const next = index + step;
      if (next < 0 || next >= total) {
        // past the edge: stretch a little, then spring back
        animate(x, [x.get(), -step * 48, 0], { duration: 0.4, ease: EASE });
        return;
      }
      setDir(step);
      onIndexChange(next);
    },
    [index, total, onIndexChange, x]
  );

  // Close: return focus to the tile of the photo currently shown (or the opener)
  const close = useCallback(() => {
    const tile = document.querySelector(`[data-gallery-id="${scope}-${item.id}"]`);
    onClose();
    requestAnimationFrame(() => (tile || openerRef.current)?.focus?.({ preventScroll: true }));
  }, [item.id, onClose, scope]);

  // Keyboard: Esc, arrows, and Tab focus trap
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key === "Tab" && dialogRef.current) {
        const nodes = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, go]);

  // Body scroll lock (compensating for the scrollbar so the page doesn't jump)
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, []);

  // Preload neighbours (large variant only)
  useEffect(() => {
    if (items[index + 1]) preload(variants(items[index + 1].src).lg);
    if (items[index - 1]) preload(variants(items[index - 1].src).lg);
  }, [index, items]);

  const ratio = item.width / item.height;
  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const morph = item.id === originId;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${item.caption}`}
      className="fixed inset-0 z-80 flex flex-col"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
    >
      {/* Backdrop */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-hangardeep/85 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        onClick={close}
      />

      {/* Top bar */}
      <motion.div
        className="relative z-2 flex items-center justify-between gap-4 px-4 py-3 sm:px-6"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
      >
        <p className="font-mono text-label uppercase text-inkdim tabular" aria-live="polite">
          <span className="text-ink">{counter.split(" / ")[0]}</span> / {counter.split(" / ")[1]}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close photo viewer"
          className="glass inline-flex h-10 w-10 items-center justify-center rounded-[3px] text-ink transition-colors hover:bg-panelhi"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </motion.div>

      {/* Stage */}
      <div className="pointer-events-none relative z-1 flex flex-1 items-center justify-center px-3 sm:px-20">
        <motion.div style={{ x }} className="flex w-full justify-center">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.id}
            custom={dir}
            className="pointer-events-auto relative"
            style={{ width: `min(94vw, calc(74vh * ${ratio}), 1600px)`, aspectRatio: `${item.width} / ${item.height}` }}
            initial={morph ? false : { opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40, transition: { duration: 0.3, ease: EASE } }}
            transition={{ duration: 0.55, ease: EASE }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: atEnd ? 0.15 : 0.6, right: atStart ? 0.15 : 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_PX) go(1);
              else if (info.offset.x > SWIPE_PX) go(-1);
            }}
          >
            <motion.div
              layoutId={morph ? `${scope}-img-${item.id}` : undefined}
              className="absolute inset-0 overflow-hidden rounded-[4px] border border-hairline shadow-gloss-lg"
              transition={{ duration: 0.6, ease: EASE }}
            >
              <SmartImage fill single src={lg} alt={item.alt} width={item.width} height={item.height} color={item.color} priority />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </div>

      {/* Caption */}
      <motion.div
        className="relative z-2 mx-auto w-full max-w-3xl px-5 pb-6 pt-4 text-center"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
      >
        <div className="flex items-center justify-between gap-3 sm:justify-center">
          {total > 1 && (
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" aria-disabled={atStart} className="aria-disabled:opacity-35 glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] text-ink sm:hidden">
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
          )}
          <div>
            <p className="font-mono text-micro uppercase text-linecyan">
              {[CATEGORY_LABEL[item.category] || item.category, item.year].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-2 text-sm text-ink sm:text-base">{item.caption}</p>
          </div>
          {total > 1 && (
            <button type="button" onClick={() => go(1)} aria-label="Next photo" aria-disabled={atEnd} className="aria-disabled:opacity-35 glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] text-ink sm:hidden">
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </motion.div>

      {/* Prev / next */}
      {total > 1 && (
        <>
          <NavButton side="left" disabled={atStart} onClick={() => go(-1)} label="Previous photo">
            <ChevronLeft size={20} strokeWidth={1.5} />
          </NavButton>
          <NavButton side="right" disabled={atEnd} onClick={() => go(1)} label="Next photo">
            <ChevronRight size={20} strokeWidth={1.5} />
          </NavButton>
        </>
      )}
    </motion.div>
  );
}

function NavButton({ side, onClick, label, disabled, children }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-disabled={disabled}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay: 0.15 }}
      className={`aria-disabled:!opacity-35 glass absolute top-1/2 z-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-[3px] text-ink transition-colors hover:bg-panelhi sm:inline-flex ${
        side === "left" ? "left-4 lg:left-6" : "right-4 lg:right-6"
      }`}
    >
      {children}
    </motion.button>
  );
}
