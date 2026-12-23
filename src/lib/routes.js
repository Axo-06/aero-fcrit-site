// One place for page chunk imports, so links can prefetch what they point to.
import { retry } from "./retry.js";

const importers = {
  "/": () => import("../pages/Home.jsx"),
  "/projects": () => import("../pages/Projects.jsx"),
  "/projects/:slug": () => import("../pages/ProjectDetail.jsx"),
  "/gallery": () => import("../pages/Gallery.jsx"),
  "/team": () => import("../pages/Team.jsx"),
  "/achievements": () => import("../pages/Achievements.jsx"),
  "/alumni": () => import("../pages/Alumni.jsx"),
  "/alumni/share": () => import("../pages/AlumniShare.jsx"),
  "/about": () => import("../pages/About.jsx"),
  "/sponsors": () => import("../pages/Sponsors.jsx"),
  "/news": () => import("../pages/News.jsx"),
  "/faq": () => import("../pages/FAQ.jsx"),
  "/contact": () => import("../pages/Contact.jsx"),
  "/blog": () => import("../pages/Blog.jsx"),
  "/blog/:slug": () => import("../pages/BlogPost.jsx"),
  "/theme-preview": () => import("../pages/ThemePreview.jsx"),
  "*": () => import("../pages/NotFound.jsx"),
};

const RELOAD_KEY = "chunk-reload";

/** Lazy-page loader: retries, then reloads once (a new deploy removes old chunk files). */
export const load = (route) => () =>
  retry(importers[route]).then(
    (mod) => {
      try {
        sessionStorage.removeItem(RELOAD_KEY);
      } catch {}
      return mod;
    },
    (err) => {
      try {
        if (navigator.onLine && !sessionStorage.getItem(RELOAD_KEY)) {
          sessionStorage.setItem(RELOAD_KEY, "1");
          window.location.reload();
          return new Promise(() => {});
        }
      } catch {}
      throw err;
    }
  );

export function prefetch(pathname) {
  if (navigator.connection?.saveData) return;
  const path = pathname.replace(/\/$/, "") || "/";
  const key = importers[path] ? path : path.startsWith("/projects/") ? "/projects/:slug" : path.startsWith("/blog/") ? "/blog/:slug" : null;
  if (key) importers[key]().catch(() => {});
}

/** Prefetch on hover, keyboard focus or touch for every internal link. Returns a cleanup. */
export function listenForIntent() {
  const onIntent = (e) => {
    const a = e.target.closest?.("a[href]");
    if (a && a.origin === window.location.origin && !a.hasAttribute("download")) prefetch(a.pathname);
  };
  const events = ["pointerover", "focusin", "touchstart"];
  events.forEach((t) => document.addEventListener(t, onIntent, { passive: true }));
  // Once the browser is idle, preload the two most visited next pages
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2000));
  const cancel = window.cancelIdleCallback || clearTimeout;
  const id = idle(() => ["/projects", "/contact"].forEach(prefetch));
  return () => {
    cancel(id);
    events.forEach((t) => document.removeEventListener(t, onIntent));
  };
}
