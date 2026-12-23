import { retry } from "../../lib/retry.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Expand, Loader2, Minimize, RotateCcw, RotateCw, Shapes } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Badge } from "../ui/Badge.jsx";
import { Button } from "../ui/Button.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};

/**
 * Free-orbit CAD viewer for a project.
 *  - project.modelUrl   → loads that .glb / .gltf / .stl / .obj when the viewer scrolls near view
 *  - file not uploaded yet, or no modelUrl → cover-image fallback with an optional,
 *    clearly labelled placeholder-geometry preview
 *  - project.modelUpAxis ("z" for CAD exports) and project.modelRotation ([x, y, z] degrees) fix orientation
 */

/** True if `url` serves a real file (the SPA rewrite answers missing files with index.html). */
async function fileExists(url) {
  try {
    const res = await fetch(url, { method: "HEAD", cache: "no-store" });
    const type = res.headers.get("content-type") || "";
    return res.ok && !type.includes("text/html");
  } catch {
    return false;
  }
}
export default function CadViewer({ project }) {
  const shellRef = useRef(null);
  const stageRef = useRef(null);
  const api = useRef(null);

  const hasModel = !!project.modelUrl;
  const placeholderKind = project.category === "Fixed-Wing" ? "fixed-wing" : "multirotor";

  // idle | checking | missing | loading | ready | error
  const [status, setStatus] = useState("idle");
  const [source, setSource] = useState(null); // { url } | { placeholder }
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  // Off by default: the visitor's own mouse/touch control comes first. Any drag stops it.
  const [autoRotate, setAutoRotate] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [pseudoFull, setPseudoFull] = useState(false);
  const isFull = fullscreen || pseudoFull;

  // Real model: start loading once the viewer is near the viewport (respects Save-Data)
  useEffect(() => {
    if (!hasModel || source) return;
    if (navigator.connection?.saveData) return; // wait for an explicit click
    const el = shellRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSource({ url: project.modelUrl });
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasModel, source, project.modelUrl]);

  // Boot the engine whenever a source is chosen
  useEffect(() => {
    if (!source) return;
    if (!hasWebGL()) {
      setStatus("error");
      setError("Your browser doesn't support WebGL, so the 3D model can't be shown.");
      return;
    }
    const ctrl = new AbortController();
    setProgress(0);
    const exists = source.url ? (setStatus("checking"), retry(() => fileExists(source.url))) : Promise.resolve(true);
    exists
      .then((ok) => {
        if (ctrl.signal.aborted) return null;
        if (!ok) {
          setStatus("missing");
          return null;
        }
        setStatus("loading");
        return retry(() => import("./cadEngine.js"));
      })
      .then((mod) =>
        mod?.createCadViewer(stageRef.current, {
          ...source,
          upAxis: source.url ? project.modelUpAxis || "y" : "y",
          rotation: source.url ? project.modelRotation : undefined,
          autoRotate,
          signal: ctrl.signal,
          onInteract: () => setAutoRotate(false),
          onProgress: (p) => setProgress(p),
          onError: (err) => {
            console.warn("[CadViewer]", err);
            setStatus("error");
            setError("The 3D model couldn't be loaded.");
          },
        })
      )
      .then((viewer) => {
        if (!viewer || ctrl.signal.aborted) return;
        api.current = viewer;
        viewer.setWireframe(wireframe);
        setStatus("ready");
      })
      .catch((err) => {
        console.warn("[CadViewer]", err);
        setStatus("error");
        setError("The 3D viewer couldn't start.");
      });
    return () => {
      ctrl.abort();
      api.current?.dispose();
      api.current = null;
    };
    // autoRotate / wireframe are applied through the api below, not by re-creating the scene
  }, [source, project.modelUpAxis, project.modelRotation]);

  useEffect(() => api.current?.setAutoRotate(autoRotate), [autoRotate]);
  useEffect(() => api.current?.setWireframe(wireframe), [wireframe]);

  // Fullscreen (native where supported, CSS overlay fallback e.g. iPhone Safari)
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => {
    if (!pseudoFull) return;
    const onKey = (e) => e.key === "Escape" && setPseudoFull(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [pseudoFull]);
  useEffect(() => {
    // canvas needs a size update after entering/leaving fullscreen
    const id = requestAnimationFrame(() => api.current?.resize());
    return () => cancelAnimationFrame(id);
  }, [isFull]);

  const toggleFullscreen = useCallback(() => {
    const el = shellRef.current;
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (pseudoFull) return setPseudoFull(false);
    if (el?.requestFullscreen && document.fullscreenEnabled) el.requestFullscreen().catch(() => setPseudoFull(true));
    else setPseudoFull(true);
  }, [pseudoFull]);

  const isPlaceholder = !!source?.placeholder;
  const showStage = status === "loading" || status === "ready";
  const format = hasModel ? project.modelUrl.split("?")[0].split(".").pop().toUpperCase() : null;

  return (
    <div
      ref={shellRef}
      className={cn(
        "relative overflow-hidden rounded-[4px] border border-hairline bg-hangardeep shadow-gloss",
        pseudoFull && "fixed inset-0 z-80 rounded-none border-0",
        fullscreen && "rounded-none border-0"
      )}
    >
      <div aria-hidden="true" className="bg-blueprint-fine pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-vignette" />
      <CornerMarks inset={12} />

      <div className={cn("relative w-full", isFull ? "h-full" : "aspect-4/3 sm:aspect-16/10")}>
        {/* 3D stage */}
        <div
          ref={stageRef}
          tabIndex={showStage ? 0 : -1}
          role={showStage ? "application" : undefined}
          aria-roledescription={showStage ? "3D viewer" : undefined}
          aria-label={
            showStage
              ? `${isPlaceholder ? "Placeholder" : "Interactive"} 3D model of ${project.name}. Drag to rotate in any direction, scroll or pinch to zoom, right-drag to pan. Keyboard: arrow keys rotate, Shift plus arrows pan, plus and minus zoom.`
              : undefined
          }
          aria-hidden={showStage ? undefined : true}
          className={cn("absolute inset-0 cursor-grab touch-none active:cursor-grabbing", !showStage && "invisible")}
        />

        {/* Loading */}
        {(status === "loading" || status === "checking") && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3" role="status">
            <Loader2 size={22} strokeWidth={1.5} className="animate-spin text-linecyan" aria-hidden="true" />
            <p className="label tabular">Loading model {progress > 0 && progress < 1 ? `${Math.round(progress * 100)}%` : ""}</p>
            <div className="h-px w-40 overflow-hidden bg-hairlinestrong">
              <div className="h-full bg-linecyan transition-[width] duration-300" style={{ width: `${Math.max(6, progress * 100)}%` }} />
            </div>
          </div>
        )}

        {/* Fallback: no model yet, not started, or error */}
        {!showStage && status !== "checking" && (
          <div className="absolute inset-0">
            {project.cover && (
              <SmartImage
                src={project.cover}
                alt={`${project.name}`}
                fill
                color={project.color}
                showPath={false}
                sizes="(min-width: 1024px) 66vw, 100vw"
                imgClassName="opacity-35 saturate-50"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-hangardeep via-hangardeep/70 to-hangardeep/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-linecyan/40 text-linecyan">
                <Box size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              {status === "error" ? (
                <>
                  <p className="font-display text-display-sm uppercase text-ink">{error}</p>
                  <Button variant="secondary" size="sm" onClick={() => setSource((s) => ({ ...s }))}>
                    Try again
                  </Button>
                </>
              ) : hasModel && status !== "missing" ? (
                <>
                  <p className="font-display text-display-sm uppercase text-ink">3D CAD model available</p>
                  <Button size="sm" onClick={() => setSource({ url: project.modelUrl })}>
                    Load 3D model
                  </Button>
                </>
              ) : (
                <>
                  <p className="font-display text-display-sm uppercase text-ink">CAD model in preparation</p>
                  <p className="max-w-sm text-sm text-inkdim">
                    The team hasn't published this airframe's 3D model yet. You can try the viewer with generic
                    {placeholderKind === "fixed-wing" ? " fixed-wing" : " multirotor"} placeholder geometry.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setSource({ placeholder: placeholderKind })}>
                    <Shapes size={14} strokeWidth={1.5} /> Preview placeholder geometry
                  </Button>
                </>
              )}
            </div>
          </div>
        )}

        {/* HUD labels */}
        {status === "ready" && (
          <>
            <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2">
              {isPlaceholder ? (
                <Badge dot="signal" className="bg-hangardeep/80 backdrop-blur-xs">Placeholder geometry · not the real airframe</Badge>
              ) : (
                <Badge tone="cyan" className="bg-hangardeep/80 backdrop-blur-xs">CAD · {format}</Badge>
              )}
            </div>
            <p className="pointer-events-none absolute bottom-17 left-4 hidden font-mono text-micro uppercase text-inkdim/80 sm:block">
              Drag to rotate 360° · Scroll to zoom · Right-drag to pan
            </p>
          </>
        )}

        {/* Toolbar */}
        {status === "ready" && (
          <div role="toolbar" aria-label="3D viewer controls" className="glass absolute inset-x-3 bottom-3 flex items-center gap-1 rounded-[3px] p-1 sm:inset-x-auto sm:right-3">
            <ToolButton label="Reset view" onClick={() => api.current?.reset()}>
              <RotateCcw size={15} strokeWidth={1.5} />
            </ToolButton>
            <ToolButton label="Auto-rotate" pressed={autoRotate} onClick={() => setAutoRotate((v) => !v)}>
              <RotateCw size={15} strokeWidth={1.5} />
            </ToolButton>
            <ToolButton label={wireframe ? "Solid view" : "Wireframe view"} pressed={wireframe} onClick={() => setWireframe((v) => !v)}>
              <Box size={15} strokeWidth={1.5} />
            </ToolButton>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-hairlinestrong" />
            <ToolButton label={isFull ? "Exit fullscreen" : "Fullscreen"} onClick={toggleFullscreen} className="ml-auto sm:ml-0">
              {isFull ? <Minimize size={15} strokeWidth={1.5} /> : <Expand size={15} strokeWidth={1.5} />}
            </ToolButton>
          </div>
        )}
      </div>

      {project.modelCaption && status === "ready" && !isPlaceholder && !isFull && (
        <p className="relative border-t border-hairline px-4 py-3 font-mono text-micro uppercase text-inkdim">{project.modelCaption}</p>
      )}
    </div>
  );
}

function ToolButton({ label, pressed, onClick, className, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed === undefined ? undefined : pressed}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-[2px] px-2.5 font-mono text-micro uppercase transition-colors duration-300",
        pressed ? "bg-linecyan/15 text-linecyan" : "text-inkdim hover:bg-white/6 hover:text-ink",
        className
      )}
    >
      {children}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}
