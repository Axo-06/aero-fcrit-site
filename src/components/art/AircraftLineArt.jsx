import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../../lib/motion.js";

// Fixed-wing planform drawn as hairline blueprint linework. Each path
// draws itself via pathLength; labels fade in after the geometry.
// Geometry is illustrative, not a real Aero FCRIT airframe.

const STROKE = "rgba(241,236,221,0.82)";
const CYAN = "rgba(127,200,190,0.85)";
const DIM = "rgba(127,200,190,0.45)";

const PATHS = [
  // Fuselage
  { d: "M400 78 C 414 92, 420 130, 420 200 L 418 470 C 416 500, 410 528, 400 540 C 390 528, 384 500, 382 470 L 380 200 C 380 130, 386 92, 400 78 Z", c: STROKE, w: 1.25 },
  // Main wing (one continuous outline)
  { d: "M420 236 L 742 262 L 748 272 L 746 300 L 420 318 M380 236 L 58 262 L 52 272 L 54 300 L 380 318", c: STROKE, w: 1.25 },
  // Ailerons / flaps
  { d: "M560 309 L 560 296 L 735 288 M240 309 L 240 296 L 65 288 M420 314 L 520 310 M380 314 L 280 310", c: STROKE, w: 0.75, o: 0.55 },
  // Horizontal stabiliser + elevator
  { d: "M418 470 L 532 484 L 536 492 L 534 506 L 416 512 M382 470 L 268 484 L 264 492 L 266 506 L 384 512 M300 504 L 500 504", c: STROKE, w: 1.1 },
  // Vertical fin (seen from above)
  { d: "M400 440 L 400 548", c: STROKE, w: 1.6 },
  // Propeller disc + spinner
  { d: "M340 70 C 360 62, 440 62, 460 70 M400 58 L 400 82", c: CYAN, w: 1 },
  // Spar & centreline (dashed)
  { d: "M60 280 L 740 280 M400 40 L 400 580", c: DIM, w: 0.6, dash: "3 5" },
  // Wingspan dimension line
  { d: "M52 196 L 748 196 M52 186 L 52 206 M748 186 L 748 206 M52 206 L 52 258 M748 206 L 748 258", c: CYAN, w: 0.8 },
  // Root chord dimension
  { d: "M786 236 L 786 318 M776 236 L 796 236 M776 318 L 796 318 M748 262 L 790 236", c: CYAN, w: 0.8, o: 0.7 },
  // CG marker
  { d: "M392 266 A 8 8 0 1 0 408 266 A 8 8 0 1 0 392 266 M400 254 L 400 278 M388 266 L 412 266", c: CYAN, w: 0.9 },
];

const LABELS = [
  { x: 400, y: 186, t: "WINGSPAN  1800", anchor: "middle", c: "#7fc8be" },
  { x: 774, y: 282, t: "C 280", anchor: "end", c: "#7fc8be" },
  { x: 418, y: 258, t: "CG  0.28 MAC", anchor: "start", c: "#afc0b6" },
  { x: 548, y: 528, t: "H-STAB", anchor: "start", c: "#afc0b6" },
  { x: 742, y: 326, t: "AILERON", anchor: "end", c: "#afc0b6" },
  { x: 58, y: 326, t: "STA 0.0", anchor: "start", c: "#afc0b6" },
];

export function AircraftLineArt({ className, delay = 0.35 }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 820 600" fill="none" className={className} role="img" aria-label="Line drawing of a fixed-wing aircraft planform with dimension lines">
      {PATHS.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke={p.c}
          strokeWidth={p.w}
          strokeDasharray={p.dash}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: p.o ?? 1 }}
          transition={{
            pathLength: { duration: 1.6, ease: EASE, delay: delay + i * 0.12 },
            opacity: { duration: 0.4, delay: delay + i * 0.12 },
          }}
        />
      ))}
      {LABELS.map((l, i) => (
        <motion.text
          key={l.t}
          x={l.x}
          y={l.y}
          textAnchor={l.anchor}
          fill={l.c}
          style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: 11, letterSpacing: "0.12em" }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 0.6, ease: EASE, delay: delay + 1.5 + i * 0.08 }}
        >
          {l.t}
        </motion.text>
      ))}
    </svg>
  );
}
