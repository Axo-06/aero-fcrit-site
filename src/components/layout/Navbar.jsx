import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { NAV as NAV_ALL, NAV_SECONDARY, CONTACT } from "../../data/site.js";
import { isVisible } from "../../lib/nav.js";
import { isMac, openCommandPalette } from "../command/CommandPalette.jsx";
import { EASE } from "../../lib/motion.js";
import { cn } from "../../lib/utils.js";
import { Logo } from "./Logo.jsx";
import { Button } from "../ui/Button.jsx";
import { Magnetic } from "../ui/Magnetic.jsx";
import { IconSwap } from "../ui/IconSwap.jsx";

const NAV = NAV_ALL.filter(isVisible);
const MORE = NAV_SECONDARY.filter(isVisible);

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuBtn = useRef(null);
  const panel = useRef(null);
  const [shortcut, setShortcut] = useState("Ctrl K");
  useEffect(() => setShortcut(isMac() ? "⌘K" : "Ctrl K"), []);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: Esc closes, focus moves into the panel, body scroll locked
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The bar shifts up 8px when scrolled (transform only), reading as a shorter nav */}
      <motion.div
        animate={{ y: scrolled && !open ? -8 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative"
      >
        {/* Glass layer fades in on scroll */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled || open ? 1 : 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="glass absolute inset-0 rounded-none border-x-0 border-t-0"
        />
        <nav aria-label="Primary" className="relative mx-auto flex h-[80px] max-w-[1280px] items-center justify-between px-5 pt-2 sm:px-6 lg:px-8">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "group relative block px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors duration-300",
                      isActive ? "text-ink" : "text-inkdim hover:text-ink",
                      item.highlight && "whitespace-nowrap font-bold !text-brass"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {/* hover underline */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-px h-px origin-left scale-x-0 bg-ink/40 transition-transform duration-500 ease-aero group-hover:scale-x-100"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          aria-hidden="true"
                          className="absolute inset-x-3.5 -bottom-px h-px bg-brass"
                          transition={{ duration: 0.5, ease: EASE }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
            <li>
              <MoreMenu />
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label={`Search the site (${shortcut})`}
              aria-keyshortcuts="Control+K Meta+K"
              className="group inline-flex h-10 items-center gap-2 rounded-[3px] border border-hairlinestrong px-2.5 text-inkdim transition-colors hover:bg-white/4 hover:text-ink xl:px-3"
            >
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
              <kbd className="hidden rounded-[2px] border border-hairline px-1.5 py-0.5 font-mono text-micro text-inkdim/80 transition-colors group-hover:text-ink xl:inline">
                {shortcut}
              </kbd>
            </button>
            <Magnetic className="hidden sm:inline-flex">
              <Button asChild size="sm">
                <Link to="/contact?type=general">Join the club</Link>
              </Button>
            </Magnetic>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-hairlinestrong text-ink transition-colors hover:bg-white/4 lg:hidden"
            >
              <IconSwap id={open ? "close" : "menu"}>
                {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
              </IconSwap>
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="glass fixed inset-x-0 top-[80px] bottom-0 overflow-y-auto border-x-0 lg:hidden"
          >
            <div className="bg-blueprint absolute inset-0 opacity-50 mask-fade-b" aria-hidden="true" />
            <ul className="relative px-5 pt-6 sm:px-6">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                  className="border-b border-hairline"
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "flex items-baseline justify-between py-4 font-display text-3xl font-bold uppercase tracking-tight",
                        isActive || item.highlight ? "text-brass" : "text-ink"
                      )
                    }
                  >
                    {item.label}
                    <span className="font-mono text-micro text-inkdim">{String(i + 1).padStart(2, "0")}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <ul className="relative grid grid-cols-2 gap-x-4 px-5 pt-6 sm:px-6">
              {MORE.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => cn("label block py-3", isActive ? "text-brass" : "text-inkdim")}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="relative flex flex-col gap-3 px-5 py-8 sm:px-6">
              <Button asChild size="lg">
                <Link to="/contact?type=general">Join the club</Link>
              </Button>
              <a href={CONTACT.opsPortal} className="label inline-flex items-center gap-1.5 py-2 hover:text-ink">
                Member portal <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Secondary pages, tucked away so the bar offers fewer choices at once. */
function MoreMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const root = useRef(null);
  const btn = useRef(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !root.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btn.current.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="more-menu"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors",
          open || MORE.some((m) => m.to === pathname) ? "text-ink" : "text-inkdim hover:text-ink"
        )}
      >
        More
        <ChevronDown size={13} strokeWidth={1.5} aria-hidden="true" className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="more-menu"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="absolute right-0 top-full mt-2 min-w-44 rounded-[4px] border border-hairlinestrong bg-hangardeep p-1.5 shadow-lift"
          >
            {MORE.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => cn("label block rounded-[2px] px-3 py-2.5 hover:bg-white/[0.06]", isActive ? "text-brass" : "text-ink")}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
