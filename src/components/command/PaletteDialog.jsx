import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Award, Box, CornerDownLeft, Copy, Download, FileText, LayoutGrid, Mail, Plane, Search, Users } from "lucide-react";
import { CONTACT } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import { cn } from "../../lib/utils.js";
import { copyText, toast } from "../ui/Toast.jsx";
import { buildIndex, search } from "./paletteIndex.js";

const GROUP_ORDER = ["Pages", "Divisions", "Projects & 3D models", "Blog articles", "Achievements", "Contact"];
const ICONS = {
  page: LayoutGrid,
  division: Users,
  project: Plane,
  model: Box,
  post: FileText,
  record: Award,
  contact: Mail,
};

export default function PaletteDialog({ open, onClose }) {
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocus = useRef(null);

  const results = useMemo(() => search(index, query), [index, query]);
  // Grouped, in a fixed group order; `flat` is the keyboard order
  const groups = useMemo(
    () => GROUP_ORDER.map((g) => ({ g, items: results.filter((r) => r.group === g) })).filter((x) => x.items.length),
    [results]
  );
  const flat = useMemo(() => groups.flatMap((x) => x.items), [groups]);

  useEffect(() => setCursor(0), [query]);

  // Open / close side effects: focus, scroll lock, focus return
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement;
    setQuery("");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      returnFocus.current?.focus?.();
    };
  }, [open]);

  // Keep the highlighted option in view
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${cursor}"]`)?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const run = async (item) => {
    if (!item) return;
    if (item.action === "copy-email") {
      const ok = await copyText(CONTACT.email);
      toast(ok ? "Email copied to clipboard" : "Couldn't copy the email", { tone: ok ? "success" : "info" });
      onClose();
      return;
    }
    if (item.action === "download") {
      const a = document.createElement("a");
      a.href = item.href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      onClose();
      return;
    }
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (flat.length ? (c + 1) % flat.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => (flat.length ? (c - 1 + flat.length) % flat.length : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setCursor(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setCursor(Math.max(0, flat.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(flat[cursor]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      // keep focus inside the dialog: the input is the only tab stop
      e.preventDefault();
    }
  };

  const activeId = flat[cursor] ? `cmd-opt-${cursor}` : undefined;
  let n = -1;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <div className="absolute inset-0 bg-hangardeep/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            className="glass relative flex max-h-[70vh] w-full max-w-[40rem] flex-col overflow-hidden rounded-[4px] shadow-gloss-lg"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-hairline px-4">
              <Search size={17} strokeWidth={1.5} className="shrink-0 text-linecyan" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-listbox"
                aria-activedescendant={activeId}
                aria-autocomplete="list"
                aria-label="Search pages, divisions, projects, articles, results and contact"
                placeholder="Jump to a project, division, article…"
                className="h-14 w-full bg-transparent text-[1rem] text-ink placeholder:text-inkdim/80 focus:outline-none focus-visible:outline-none"
                spellCheck={false}
                autoComplete="off"
              />
              <kbd className="hidden shrink-0 rounded-[2px] border border-hairlinestrong px-1.5 py-0.5 font-mono text-micro text-inkdim sm:inline">ESC</kbd>
            </div>

            <div ref={listRef} id="cmd-listbox" role="listbox" aria-label="Results" className="overflow-y-auto overscroll-contain p-2">
              {groups.length === 0 && (
                <p className="px-3 py-10 text-center font-mono text-label uppercase text-inkdim" role="status">
                  No matches for “{query}”
                </p>
              )}
              {groups.map(({ g, items }) => (
                <div key={g} role="group" aria-labelledby={`cmd-g-${g}`} className="mb-2 last:mb-0">
                  <p id={`cmd-g-${g}`} className="px-3 pb-1.5 pt-2 font-mono text-micro uppercase text-linecyan/80">
                    {g}
                  </p>
                  {items.map((it) => {
                    n += 1;
                    const i = n;
                    const active = i === cursor;
                    const Icon = it.action === "copy-email" ? Copy : it.action === "download" ? Download : ICONS[it.kind] || LayoutGrid;
                    return (
                      <div
                        key={it.id}
                        id={`cmd-opt-${i}`}
                        data-index={i}
                        role="option"
                        aria-selected={active}
                        onMouseMove={() => cursor !== i && setCursor(i)}
                        onClick={() => run(it)}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-[3px] px-3 py-2.5 transition-colors duration-150",
                          active ? "bg-panelhi text-ink" : "text-inkdim"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border",
                            active ? "border-brass/50 text-brass" : "border-hairline text-inkdim"
                          )}
                        >
                          <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={cn("block truncate text-[0.95rem]", active && "text-ink")}>{it.title}</span>
                          {it.subtitle && <span className="block truncate font-mono text-micro uppercase text-inkdim/80">{it.subtitle}</span>}
                        </span>
                        {active && <CornerDownLeft size={14} strokeWidth={1.5} className="shrink-0 text-inkdim" aria-hidden="true" />}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="hidden items-center gap-4 border-t border-hairline px-4 py-2.5 font-mono text-micro uppercase text-inkdim sm:flex">
              <span>↑ ↓ navigate</span>
              <span>↵ open</span>
              <span className="ml-auto tabular">{flat.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
