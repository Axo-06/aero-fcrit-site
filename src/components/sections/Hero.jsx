import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LATEST, SITE } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import { Button } from "../ui/Button.jsx";
import { Badge } from "../ui/Badge.jsx";
import { Container } from "../ui/Container.jsx";
import { Magnetic } from "../ui/Magnetic.jsx";
import { MaskedLines } from "../ui/MaskedLines.jsx";
import { AircraftLineArt } from "../art/AircraftLineArt.jsx";

// IMAGE: /images/hero/hero-main.webp (2400x1350) — optional photographic layer at low opacity.
// IMAGE: /images/hero/hero-mobile.webp (900x1200)
// If the files don't exist the <img> simply hides itself; the line-art hero stands on its own.
const HERO_IMG = "/images/hero/hero-main.webp";
const HERO_IMG_MOBILE = "/images/hero/hero-mobile.webp";

const rise = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      {/* Optional photo layer */}
      <motion.picture style={{ y: photoY }} className="absolute inset-0 -z-20" aria-hidden="true">
        <source media="(max-width: 767px)" srcSet={HERO_IMG_MOBILE} />
        <img
          src={HERO_IMG}
          alt=""
          width="2400"
          height="1350"
          fetchpriority="high"
          decoding="async"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="h-full w-full object-cover opacity-[0.22] saturate-[0.6]"
        />
      </motion.picture>

      {/* Blueprint grid with slow parallax */}
      <motion.div aria-hidden="true" style={{ y: gridY }} className="bg-blueprint-fine absolute inset-x-0 -top-[10%] -z-10 h-[130%] mask-fade-y" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_75%_40%,rgba(127,200,190,0.07),transparent_70%),radial-gradient(ellipse_50%_50%_at_10%_90%,rgba(206,158,82,0.06),transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-hangar" />

      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="relative z-[1] lg:col-span-6 xl:col-span-6">
          <motion.div {...rise(0)}>
            <Link to={LATEST.to} className="group inline-flex max-w-full">
              <Badge dot="signal" className="max-w-full whitespace-normal py-2 text-left leading-snug transition-colors group-hover:border-hairlinestrong group-hover:text-ink">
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

          <motion.p {...rise(0.45)} className="mt-7 max-w-[34rem] text-lede text-inkdim">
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
              <Link to="/contact">Join the club</Link>
            </Button>
          </motion.div>

          <motion.dl {...rise(0.75)} className="mt-14 hidden grid-cols-3 gap-6 border-t border-hairline pt-6 sm:grid">
            {[
              ["Est.", SITE.founded],
              ["Divisions", "Fixed-wing · Multirotor"],
              ["Base", "Vashi, Navi Mumbai"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd className="mt-1.5 font-mono text-[0.8rem] text-ink">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Line-art aircraft */}
        <motion.div style={{ y: artY }} className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto aspect-[820/600] w-full max-w-[720px]">
            <AircraftLineArt className="absolute inset-0 h-full w-full" />
            {/* Spec callout */}
            <motion.div
              {...rise(2)}
              className="glass absolute -bottom-4 left-0 hidden rounded-[4px] px-4 py-3 sm:block md:left-4"
            >
              <p className="font-mono text-micro uppercase text-linecyan">Fig. 01 — Planform</p>
              <p className="mt-1 font-mono text-[0.72rem] text-inkdim">Illustrative airframe, dimensions in mm</p>
            </motion.div>
          </div>
        </motion.div>
      </Container>

      {/* Coordinates + scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 hidden md:block">
        <Container className="flex items-end justify-between">
          <motion.p {...rise(1)} className="label text-inkdim/70">{SITE.coords}</motion.p>
          <motion.div {...rise(1.1)} className="flex items-center gap-3">
            <span className="label text-inkdim/70">Scroll</span>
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
