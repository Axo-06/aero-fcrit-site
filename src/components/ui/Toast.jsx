import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Info } from "lucide-react";
import { EASE } from "../../lib/motion.js";

// Tiny global toast store: toast("Copied") from anywhere, <Toaster /> renders them.
let items = [];
let seq = 0;
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export function toast(message, { tone = "success", duration = 2600 } = {}) {
  const id = ++seq;
  items = [...items, { id, message, tone }].slice(-3);
  emit();
  setTimeout(() => {
    items = items.filter((t) => t.id !== id);
    emit();
  }, duration);
}

const subscribe = (l) => (listeners.add(l), () => listeners.delete(l));
const snapshot = () => items;

export function Toaster() {
  const list = useSyncExternalStore(subscribe, snapshot, snapshot);
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4">
      <AnimatePresence initial={false}>
        {list.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="glass flex items-center gap-2.5 rounded-[3px] px-4 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink shadow-lift"
          >
            {t.tone === "success" ? (
              <Check size={14} strokeWidth={1.75} className="text-linecyan" aria-hidden="true" />
            ) : (
              <Info size={14} strokeWidth={1.75} className="text-brass" aria-hidden="true" />
            )}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** Copy text to the clipboard (with a fallback for older / non-secure contexts). */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}
