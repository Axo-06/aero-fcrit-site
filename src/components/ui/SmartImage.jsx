import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils.js";
import { variants } from "../../lib/image.js";
import BLUR from "../../data/blur.json";
import { AirfoilIcon } from "../art/AirfoilIcon.jsx";

/**
 * Image with:
 *  - explicit width/height (no layout shift) and aspect-ratio box
 *  - srcset from the -sm/-md/-lg convention
 *  - blurred preview (or dominant colour) → sharpens in on load
 *  - two automatic retries before giving up
 *  - blueprint fallback tile (with the expected path) when the file is missing
 *
 * `fill` makes it cover its positioned parent instead of sizing itself.
 */
export function SmartImage({
  src,
  alt = "",
  width,
  height,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  color,
  fill = false,
  priority = false,
  single = false, // true → load exactly `src`, no srcset (used by the lightbox)
  className,
  imgClassName,
  showPath = true,
  fallback = "placeholder", // "placeholder" → blueprint tile when missing · "none" → render nothing
  onLoad,
  onError,
}) {
  const [state, setState] = useState("loading"); // loading | loaded | error
  const [attempt, setAttempt] = useState(0);
  const retryTimer = useRef(null);
  useEffect(() => () => clearTimeout(retryTimer.current), []);
  // An image can finish before React attaches onLoad (cached or preloaded)
  const imgRef = useRef(null);
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) setState("loaded");
  }, [src, attempt]);
  const v = variants(src);
  const blurred = BLUR[src];
  const ratio = width && height ? `${width} / ${height}` : undefined;

  return (
    <div
      className={cn("relative overflow-hidden bg-panel", fill ? "absolute inset-0" : "w-full", className)}
      style={{ aspectRatio: fill ? undefined : ratio, backgroundColor: color || undefined }}
    >
      {blurred && state === "loading" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 scale-110 bg-cover bg-center blur-lg"
          style={{ backgroundImage: `url(data:image/webp;base64,${blurred})` }}
        />
      )}

      {state !== "error" && src && (
        <img
          key={`${src}-${attempt}`}
          ref={imgRef}
          src={single ? src : v?.md}
          srcSet={single ? undefined : v?.srcSet}
          sizes={single ? undefined : sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchpriority={priority ? "high" : undefined}
          onLoad={(e) => {
            setState("loaded");
            onLoad?.(e);
          }}
          onError={(e) => {
            if (attempt < 2) {
              retryTimer.current = setTimeout(() => setAttempt((a) => a + 1), 800 * (attempt + 1));
              return;
            }
            setState("error");
            onError?.(e);
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-[opacity,filter,transform] duration-500 ease-aero",
            state === "loaded" ? "opacity-100 blur-0" : "opacity-0 blur-md",
            imgClassName
          )}
        />
      )}

      {state === "loading" && fallback === "placeholder" && (
        <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <span className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/3 to-transparent" />
        </span>
      )}

      {(state === "error" || !src) && fallback === "placeholder" && <ImageFallback path={src} showPath={showPath} label={alt} />}
    </div>
  );
}

/** Placeholder tile: panel colour, blueprint grid, airfoil glyph, mono path label. */
export function ImageFallback({ path, showPath = true, label }) {
  return (
    <div role="img" aria-label={label || "Image coming soon"} className="absolute inset-0 bg-panel bg-blueprint-fine">
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-hangardeep/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
        <AirfoilIcon className="h-8 w-24 text-linecyan/50" />
        {showPath && path && (
          <span className="max-w-full break-all font-mono text-[0.6rem] leading-snug tracking-wide text-inkdim/80">
            {path.replace(/-(lg|md|sm)\.webp$/, "-{sm,md,lg}.webp")}
          </span>
        )}
      </div>
    </div>
  );
}
