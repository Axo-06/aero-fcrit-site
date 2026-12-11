// Gallery data. Adding a photo = drop 3 files in a folder + paste one object here.
//
// 1. Put originals in a folder and run (from the project root):
//      npx -y -p sharp@0.33 node scripts/make-variants.mjs ./originals ./public/images/gallery/<category>
//    It writes name-sm.webp (600w), name-md.webp (1200w), name-lg.webp (2000w)
//    and prints width / height / color for step 2.
// 2. Paste an object below. `src` points at the -lg file; the -sm/-md
//    variants are derived automatically for srcset.
//
// Fields
//   id        unique string (use the file name)
//   src       "/images/gallery/<category>/<name>-lg.webp"
//   thumb?    optional custom thumbnail (defaults to the -md variant)
//   alt       what the photo shows, for screen readers
//   caption   short line shown on hover and in the lightbox
//   category  "builds" | "flight-tests" | "competitions" | "team-events" | "workshop"
//   year      number
//   width     original pixel width  (prevents layout shift)
//   height    original pixel height
//   color?    dominant colour placeholder while loading (printed by the script)
//   featured? true → appears in the 6-image strip on the home page
//
// Entries whose file does not exist yet render as a blueprint placeholder
// tile showing the expected path, so nothing ever looks broken.

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "builds", label: "Builds" },
  { id: "flight-tests", label: "Flight Tests" },
  { id: "competitions", label: "Competitions" },
  { id: "team-events", label: "Team & Events" },
  { id: "workshop", label: "Workshop" },
];

export const GALLERY = [
  // ---- Real photos (already converted) ---------------------------------
  {
    id: "thestral-quadrotor-aerothon-2026",
    src: "/images/gallery/builds/thestral-quadrotor-aerothon-2026-lg.webp",
    alt: "Team Thestral's quadrotor with LiDAR and GPS mast, resting on grass with its AeroTHON 2026 badge",
    caption: "Thestral quadrotor, AeroTHON 2026 configuration",
    category: "builds",
    year: 2026,
    width: 1280,
    height: 1706,
    color: "#5d6650",
    featured: true,
  },
  {
    id: "aerothon-2026-winners",
    src: "/images/gallery/competitions/aerothon-2026-winners-lg.webp",
    alt: "Team Thestral on stage holding the winners' cheque at the AeroTHON 2026 valedictory ceremony",
    caption: "AIR 1 at SAE AeroTHON 2026, Bengaluru",
    category: "competitions",
    year: 2026,
    width: 1280,
    height: 960,
    color: "#4a5060",
    featured: true,
  },
  {
    id: "garuda-fixed-wing-dusk",
    src: "/images/gallery/builds/garuda-fixed-wing-dusk-lg.webp",
    alt: "Blue, white and red high-wing aircraft on a dry field at dusk",
    caption: "Team Garuda fixed-wing on the field", // REPLACE: name the airframe
    category: "builds",
    year: 2026,
    width: 800,
    height: 1066,
    color: "#6b6152",
    featured: true,
  },
  {
    id: "aero-fcrit-crew",
    src: "/images/gallery/team-events/aero-fcrit-crew-lg.webp",
    alt: "Around twenty club members posing together outdoors at night",
    caption: "The Aero FCRIT crew",
    category: "team-events",
    year: 2026, // REPLACE: confirm year
    width: 1600,
    height: 1200,
    color: "#1f1c18",
    featured: true,
  },
  {
    id: "garuda-twin-boom-airframe",
    src: "/images/gallery/builds/garuda-twin-boom-airframe-lg.webp",
    alt: "Twin-boom fixed-wing aircraft with a white fuselage pod on grass",
    caption: "Twin-boom airframe", // REPLACE: name / year
    category: "builds",
    year: 2025, // REPLACE: confirm year
    width: 1178,
    height: 870,
    color: "#7a6a40",
    featured: true,
  },
  {
    id: "thestral-design-review",
    src: "/images/gallery/workshop/thestral-design-review-lg.webp",
    alt: "Students and faculty standing behind a quadrotor and laptop on a lab bench",
    caption: "Design review with faculty advisors", // REPLACE: confirm context
    category: "workshop",
    year: 2026, // REPLACE: confirm year
    width: 800,
    height: 1066,
    color: "#8a8a86",
    featured: true,
  },
  {
    id: "saeindia-southern-section-podium",
    src: "/images/gallery/competitions/saeindia-southern-section-podium-lg.webp",
    alt: "Team members and officials on stage in front of a SAEINDIA banner, holding certificates",
    caption: "SAEINDIA event, Prathyusha Engineering College", // REPLACE: event name + result
    category: "competitions",
    year: 2025, // REPLACE: confirm year
    width: 800,
    height: 600,
    color: "#3a2e2a",
  },
  {
    id: "technoxian-2026-auditorium",
    src: "/images/gallery/competitions/technoxian-2026-auditorium-lg.webp",
    alt: "Audience seated in a large auditorium facing a stage screen",
    caption: "Technoxian 2026",
    category: "competitions",
    year: 2026,
    width: 1599,
    height: 899,
    color: "#3a1a1a",
  },

  // ---- Placeholders: drop the files in and these light up -------------
  // IMAGE: /images/gallery/flight-tests/garuda-hand-launch-lg.webp
  {
    id: "garuda-hand-launch",
    src: "/images/gallery/flight-tests/garuda-hand-launch-lg.webp",
    alt: "Pilot hand-launching a fixed-wing aircraft", // REPLACE
    caption: "Hand launch, first flight of the season", // REPLACE
    category: "flight-tests",
    year: 2026,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/flight-tests/thestral-autonomy-trial-lg.webp
  {
    id: "thestral-autonomy-trial",
    src: "/images/gallery/flight-tests/thestral-autonomy-trial-lg.webp",
    alt: "Quadrotor hovering above a landing marker during an autonomous trial", // REPLACE
    caption: "Autonomous precision-landing trial", // REPLACE
    category: "flight-tests",
    year: 2026,
    width: 1600,
    height: 2000,
  },
  // IMAGE: /images/gallery/flight-tests/payload-drop-test-lg.webp
  {
    id: "payload-drop-test",
    src: "/images/gallery/flight-tests/payload-drop-test-lg.webp",
    alt: "Payload being lowered on a tether from a hovering drone", // REPLACE
    caption: "Tethered payload drop, 5 m", // REPLACE
    category: "flight-tests",
    year: 2026,
    width: 2000,
    height: 1125,
  },
  // IMAGE: /images/gallery/flight-tests/garuda-low-pass-lg.webp
  {
    id: "garuda-low-pass",
    src: "/images/gallery/flight-tests/garuda-low-pass-lg.webp",
    alt: "Fixed-wing aircraft in a low pass over the runway", // REPLACE
    caption: "Low pass during envelope expansion", // REPLACE
    category: "flight-tests",
    year: 2025,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/builds/propulsion-thrust-bench-lg.webp
  {
    id: "propulsion-thrust-bench",
    src: "/images/gallery/builds/propulsion-thrust-bench-lg.webp",
    alt: "Motor and propeller mounted on a thrust test stand", // REPLACE
    caption: "Thrust-stand characterisation", // REPLACE
    category: "builds",
    year: 2026,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/workshop/wing-layup-lg.webp
  {
    id: "wing-layup",
    src: "/images/gallery/workshop/wing-layup-lg.webp",
    alt: "Wing ribs and spar being assembled on a build board", // REPLACE
    caption: "Wing rib and spar assembly", // REPLACE
    category: "workshop",
    year: 2026,
    width: 1600,
    height: 2000,
  },
  // IMAGE: /images/gallery/workshop/avionics-harness-lg.webp
  {
    id: "avionics-harness",
    src: "/images/gallery/workshop/avionics-harness-lg.webp",
    alt: "Close-up of a flight controller and wiring harness being soldered", // REPLACE
    caption: "Avionics harness build", // REPLACE
    category: "workshop",
    year: 2026,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/competitions/ddc-2026-flight-line-lg.webp
  {
    id: "ddc-2026-flight-line",
    src: "/images/gallery/competitions/ddc-2026-flight-line-lg.webp",
    alt: "Team Garuda at the flight line during SAEISS DDC 2026", // REPLACE
    caption: "SAEISS DDC 2026 flight line", // REPLACE
    category: "competitions",
    year: 2026,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/team-events/induction-workshop-lg.webp
  {
    id: "induction-workshop",
    src: "/images/gallery/team-events/induction-workshop-lg.webp",
    alt: "Senior members teaching first-years at an induction workshop", // REPLACE
    caption: "Induction workshop for first-years", // REPLACE
    category: "team-events",
    year: 2026,
    width: 2000,
    height: 1333,
  },
  // IMAGE: /images/gallery/team-events/outreach-demo-lg.webp
  {
    id: "outreach-demo",
    src: "/images/gallery/team-events/outreach-demo-lg.webp",
    alt: "Students watching a drone demonstration on campus", // REPLACE
    caption: "Campus outreach demo", // REPLACE
    category: "team-events",
    year: 2025,
    width: 1600,
    height: 2000,
  },
];

export const FEATURED_GALLERY = GALLERY.filter((g) => g.featured).slice(0, 6);
