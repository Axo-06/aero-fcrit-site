import { useEffect, useRef, useState } from "react";
import { Box } from "lucide-react";
import { cn } from "../../lib/utils.js";
import CadSpin from "./CadSpin.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";

const VIEWS = [
  ["turntable", "Turntable"],
  ["exploded", "Exploded view"],
];

/**
 * Rendered CAD videos and drag-to-spin turntables (project.cadVideos), so no CAD geometry reaches the browser.
 * A view whose file isn't uploaded yet shows the cover image with an "in preparation" note.
 */
export default function CadVideo({ project }) {
  const views = VIEWS.filter(([id]) => project.cadVideos?.[id]);
  const [active, setActive] = useState(views[0]?.[0]);
  const [failed, setFailed] = useState({});
  const videoRef = useRef(null);

  const clip = project.cadVideos?.[active];
  const label = views.find(([id]) => id === active)?.[1];
  const file = clip?.frames || clip?.src;
  const playable = !!clip && !failed[file];
  const seamless = playable && (clip.blend || clip.frames); // no frame: the page is the background

  const markFailed = () => setFailed((f) => ({ ...f, [file]: true }));

  // Play while on screen. A clip the visitor paused stays paused.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || navigator.connection?.saveData) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wanted = true; // false once the visitor pauses
    let autoPausing = false;
    const onPlay = () => (wanted = true);
    const onPause = () => {
      if (!autoPausing) wanted = false;
      autoPausing = false;
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (wanted) video.play().catch(() => {});
        } else if (!video.paused) {
          autoPausing = true;
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(video);
    return () => {
      io.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [clip?.src, playable]);

  return (
    <div
      className={cn(
        "overflow-hidden",
        // Page colour behind a blended clip, so its black background becomes the page
        seamless ? "bg-hangar" : "rounded-[4px] border border-hairline bg-hangardeep shadow-gloss"
      )}
    >
      {views.length > 1 && (
        <div role="group" aria-label="CAD video view" className={cn("flex gap-1 border-b border-hairline", seamless ? "pb-2" : "p-2")}>
          {views.map(([id, name]) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === active}
              onClick={() => setActive(id)}
              className={cn(
                "h-10 rounded-[2px] px-4 font-mono text-micro uppercase transition-colors duration-300",
                id === active ? "bg-linecyan/15 text-linecyan" : "text-inkdim hover:bg-white/6 hover:text-ink"
              )}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className={cn("relative w-full", playable && clip.portrait ? "mx-auto aspect-4/5 max-w-[64svh]" : "aspect-4/3 sm:aspect-16/10")}>
        {playable && clip.frames ? (
          <CadSpin key={file} clip={clip} name={project.name} onError={markFailed} />
        ) : playable ? (
          <video
            key={clip.src}
            ref={videoRef}
            src={clip.src}
            poster={clip.poster}
            aria-label={`${label} video of the ${project.name} CAD model`}
            className={cn("absolute inset-0 h-full w-full bg-black object-contain", clip.blend && "mix-blend-screen")}
            controls
            controlsList="nodownload"
            disablePictureInPicture
            muted
            loop
            playsInline
            preload="metadata"
            onContextMenu={(e) => e.preventDefault()}
            onError={markFailed}
          />
        ) : (
          <>
            {project.cover && (
              <SmartImage
                src={project.cover}
                alt={project.name}
                fill
                color={project.color}
                showPath={false}
                sizes="(min-width: 1024px) 66vw, 100vw"
                imgClassName="opacity-35 saturate-50"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-hangardeep via-hangardeep/70 to-hangardeep/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
              <Box size={24} strokeWidth={1.5} className="text-linecyan" aria-hidden="true" />
              <p className="font-display text-display-sm uppercase text-ink">{label || "CAD"} video in preparation</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
