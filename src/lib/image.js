import { useEffect, useState } from "react";
import { retry } from "./retry.js";

// Image helpers for the -sm / -md / -lg variant convention.
//   /images/gallery/builds/garuda-wing-lg.webp
//   → sm: 600w, md: 1200w, lg: 2000w
// A src that does not follow the convention is used as-is.

const VARIANT = /-(sm|md|lg)\.(webp|avif|jpe?g|png)$/i;

export function variants(src) {
  if (!src) return null;
  const m = src.match(VARIANT);
  if (!m) return { sm: src, md: src, lg: src, srcSet: undefined };
  const base = src.replace(VARIANT, "");
  const ext = m[2];
  const sm = `${base}-sm.${ext}`;
  const md = `${base}-md.${ext}`;
  const lg = `${base}-lg.${ext}`;
  return { sm, md, lg, srcSet: `${sm} 600w, ${md} 1200w, ${lg} 2000w` };
}

// Preload an image URL (used by the lightbox for adjacent slides).
const preloaded = new Set();
export function preload(url) {
  if (!url || preloaded.has(url) || typeof Image === "undefined") return;
  preloaded.add(url);
  const img = new Image();
  img.decoding = "async";
  img.src = url;
}

// Resolves to "ok" once the image has loaded, or "missing" if it can't be loaded.
// Used where a missing photo should leave no trace (e.g. achievements).
const cache = new Map();
export function useImageStatus(src) {
  const [status, setStatus] = useState(() => (src ? cache.get(src) || "loading" : "missing"));
  useEffect(() => {
    if (!src) return setStatus("missing");
    if (cache.has(src)) return setStatus(cache.get(src));
    let alive = true;
    const attempt = () =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = resolve;
        img.onerror = reject;
        img.src = src;
      });
    retry(attempt).then(
      () => {
        cache.set(src, "ok");
        if (alive) setStatus("ok");
      },
      () => {
        cache.set(src, "missing");
        if (alive) setStatus("missing");
      }
    );
    return () => {
      alive = false;
    };
  }, [src]);
  return status;
}
