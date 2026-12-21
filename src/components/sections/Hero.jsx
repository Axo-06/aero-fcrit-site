import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { LATEST, SITE } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import { Button } from "../ui/Button.jsx";
import { Badge } from "../ui/Badge.jsx";
import { Container } from "../ui/Container.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { Magnetic } from "../ui/Magnetic.jsx";
import { MaskedLines } from "../ui/MaskedLines.jsx";

// Background footage. A random clip plays first (1 in 2 each), then they alternate.
// VIDEO:  H.264 .mp4, 1280px wide, no audio, ~10 s, < 2 MB each
// IMAGE:  the clip's first frame; shown while loading, with reduced motion,
//         and on data-saver connections
const HERO_CLIPS = [
  {
    video: "/media/hero/first-flight.mp4",
    poster: "/media/hero/first-flight-poster.webp",
    caption: "Onboard FPV · maiden flight", // REPLACE: name the airframe / team
  },
  {
    video: "/media/hero/drone.mp4",
    poster: "/media/hero/drone-poster.webp",
    caption: "Drone flight", // REPLACE: name the drone / team
  },
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

function useSaveData() {
  if (typeof navigator === "undefined") return false;
  return Boolean(navigator.connection && navigator.connection.saveData);
}

export default function Hero() {
  const ref = useRef(null);
  const videoRefs = useRef([]);
  const reduce = useReducedMotion();
  const saveData = useSaveData();
  const showVideo = !reduce && !saveData;
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [first] = useState(() => Math.floor(Math.random() * HERO_CLIPS.length));
  const [active, setActive] = useState(first);
  const [inView, setInView] = useState(true);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  // Pause when the hero is off-screen (saves battery / CPU on phones)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Only the active clip plays
  useEffect(() => {
    const v = videoRefs.current[active];
    if (!v || !showVideo) return;
    if (playing && inView) v.play().catch(() => {});
    else v.pause();
  }, [active, playing, inView, showVideo]);

  // Switch to the other clip; if it hasn't loaded, replay this one
  function handleEnded() {
    const next = (active + 1) % HERO_CLIPS.length;
    const v = videoRefs.current[next];
    if (v && v.readyState >= 3) {
      v.currentTime = 0;
      setActive(next);
    } else {
      videoRefs.current[active].play().catch(() => {});
    }
  }

  function toggle() {
    setPlaying((p) => !p);
  }

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 pt-32 md:items-center md:pb-24">
      {/* Footage */}
      <motion.div aria-hidden="true" style={{ y: mediaY, scale: mediaScale }} className="absolute inset-0 -z-30 will-transform">
        <img src={HERO_CLIPS[active].poster} alt="" className="absolute inset-0 h-full w-full object-cover" fetchpriority="high" decoding="async" />
        {showVideo &&
          HERO_CLIPS.map((clip, i) => (
            <video
              key={clip.video}
              ref={(el) => (videoRefs.current[i] = el)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-aero ${ready && i === active ? "opacity-100" : "opacity-0"}`}
              src={clip.video}
              muted
              playsInline
              preload="auto"
              onPlaying={() => setReady(true)}
              onError={() => i === active && setActive(0)}
              onEnded={handleEnded}
            />
          ))}
      </motion.div>

      {/* Grade: darken for legibility, keep the footage readable on the right */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgb(var(--c-hangardeep)/0.92)_0%,rgb(var(--c-hangardeep)/0.72)_36%,rgb(var(--c-hangardeep)/0.12)_70%,rgb(var(--c-hangardeep)/0.25)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgb(var(--c-hangardeep)/0.6)_0%,transparent_20%,transparent_62%,rgb(var(--c-hangar))_100%)]" />
      <motion.div aria-hidden="true" style={{ y: gridY }} className="bg-blueprint absolute inset-x-0 -top-[10%] -z-10 h-[130%] opacity-40 mask-fade-y" />

      <Container className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
        {/* Copy */}
        <div className="relative z-[1] lg:col-span-7">
          <motion.div {...rise(0)}>
            <Link to={LATEST.to} className="group inline-flex max-w-full">
              <Badge dot="signal" className="max-w-full whitespace-normal bg-hangardeep/60 py-2 text-left leading-snug backdrop-blur-sm transition-colors group-hover:border-hairlinestrong group-hover:text-ink">
                <span className="shrink-0 text-ink">{LATEST.label}</span>
                <span aria-hidden="true" className="h-3 w-px shrink-0 bg-hairlinestrong" />
                {LATEST.text}
              </Badge>
            </Link>
          </motion.div>

          <MaskedLines
            className="mt-8 font-display text-display-2xl font-extrabold uppercase text-ink"
            lines={[
              "We design",
              <>
                what <span className="text-brass">flies.</span>
              </>,
            ]}
          />

          <motion.p {...rise(0.45)} className="mt-7 max-w-[34rem] text-lede text-ink/80">
            {SITE.name} is the aeromodelling and UAV design club at {SITE.institute}. Students take fixed-wing aircraft
            and autonomous multirotors from first principles to flight: airframe, propulsion and flight control, designed,
            built and flown in-house.
          </motion.p>

          <motion.div {...rise(0.6)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <Link to="/projects">
                  Explore the fleet <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-500 ease-aero group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact?type=general">Join the club</Link>
            </Button>
          </motion.div>
        </div>

        {/* Feed label (HUD-style, glass) */}
        <motion.div {...rise(0.9)} className="hidden justify-end lg:col-span-5 lg:flex">
          <div className="glass relative w-full max-w-[340px] rounded-[4px] p-5">
            <CornerMarks inset={8} />
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-mono text-micro uppercase text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal animate-status-pulse" />
                Flight footage
              </p>
              {showVideo && (
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={playing ? "Pause background video" : "Play background video"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-hairlinestrong text-inkdim transition-colors hover:text-ink"
                >
                  {playing ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} />}
                </button>
              )}
            </div>
            <p className="mt-3 font-mono text-[0.78rem] text-inkdim">{HERO_CLIPS[active].caption}</p>
            <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-hairline pt-4">
              {[
                ["Est.", SITE.founded],
                ["Divisions", "02"],
                ["Base", "Vashi"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-micro uppercase text-inkdim/80">{k}</dt>
                  <dd className="mt-1 font-mono text-[0.8rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </Container>

      {/* Mobile pause control (WCAG 2.2.2: moving content can be paused) */}
      {showVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="glass absolute bottom-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-[3px] text-ink lg:hidden"
        >
          {playing ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} />}
        </button>
      )}

      {/* Coordinates + scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 hidden md:block">
        <Container className="flex items-end justify-between">
          <motion.p {...rise(1)} className="label text-inkdim/80">{SITE.coords}</motion.p>
          <motion.div {...rise(1.1)} className="flex items-center gap-3">
            <span className="label text-inkdim/80">Scroll</span>
            <span className="relative h-10 w-px overflow-hidden bg-hairline">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-brass"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 2.2, ease: EASE, repeat: Infinity, repeatDelay: 0.4 }}
              />
            </span>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
