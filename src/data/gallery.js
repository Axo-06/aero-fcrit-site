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
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
  {
    id: "aerothon-2026-winners",
    src: "/images/gallery/competitions/aerothon-2026-winners-lg.webp",
    alt: "Team Thestral on stage holding the winners' cheque at the AeroTHON 2026 valedictory ceremony",
    caption: "AIR 1 at SAE AeroTHON 2026 at Presidency University, Bengaluru",
    category: "competitions",
    year: 2026,
    width: 1280,
    height: 960,
    color: "#4a5060",
    featured: true,
  },
   {
    id: "saeindia-southern-section-podium",
    src: "/images/gallery/competitions/saeindia-southern-section-podium-lg.webp",
    alt: "Team members and officials on stage in front of a SAEINDIA banner, holding certificates",
    caption: "AIR 1 at SAEINDIA Southern Section DDC 2026  at KCG College of Technology", // REPLACE: event name + result
    category: "competitions",
    year: 2026, 
    width: 800,
    height: 600,
    color: "#3a2e2a",
  },
  {
    id: "aerofcrit-2026-crew",
    src: "/images/gallery/team-events/aerofcrit-2026-crew.jpeg",
    alt: "AeroFCRIT 2026 crew members posing together",
    caption: "AeroFCRIT 2026 crew members posing together", // REPLACE: event name + result
    category: "team-events",
    year: 2026, 
    width: 800,
    height: 600,
    color: "#3a2e2a",
  },
  {
    id: "aerothon-faculty",
    src: "/images/gallery/team-events/aerothon-faculty.jpg",
    alt: "AeroTHON winning crew with the faculty members",
    caption: "AeroTHON 2026 winning crew with the faculty members", // REPLACE: event name + result
    category: "team-events",
    year: 2026, 
    width: 800,
    height: 600,
    color: "#3a2e2a",
  },
  
   {
    id: "saeindia-southern-section-drone",
    src: "/images/gallery/competitions/aerothon-drone.jpg",
    alt: "Aerothon 2026 drone at the start point",
    caption: "Aerothon 2026 drone at the start point", // REPLACE: event name + result
    category: "competitions",
    year: 2026, 
    width: 800,
    height: 600,
    color: "#3a2e2a",
  },
  {
    id: "thestral-aerothon-corridor-2026",
    src: "/images/gallery/competitions/aerothon-corridor.jpg",
    alt: "Thestral quadrotor in the the aerothon corridor performing the autonomous mission, AeroTHON 2026 configuration",
    caption: "Thestral drone in the the aerothon corridor performing the autonomous mission",
    category: "competitions",
    year: 2026,
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
  {
    id: "thestral-aerothon-manual-2026",
    src: "/images/gallery/competitions/aerothon-manual.jpg",
    alt: "Thestral quadrotor in the the aerothon corridor performing the manual mission, AeroTHON 2026 configuration",
    caption: "Thestral drone in the the aerothon corridor performing the manual mission",
    category: "competitions",
    year: 2026,
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
  
   {
    id: "thestral-addc-2025-26",
    src: "/images/gallery/competitions/ADDC W 25-26.jpg",
    alt: "Team Thestral  members at the ADDC 2025-26 Workshop",
    caption: "Team Thestral members at the ADDC 2025-26 Workshop",
    category: "competitions",
    year: 2026,
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
   {
    id: "garuda-ddc-2024-25",
    src: "/images/gallery/competitions/Garuda-1.jpeg",
    alt: "Team Garuda members at the DDC 2025",
    caption: "Team Garuda members at the DDC 2025",
    category: "competitions",
    year: 2026,
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
  
  {
    id: "aero-fcrit-crew",
    src: "/images/gallery/team-events/aero-fcrit-crew-lg.webp",
    alt: "Around twenty club members posing together outdoors at night",
    caption: "The Aero FCRIT crew during ETAMAX 2025",
    category: "team-events",
    year: 2026, // REPLACE: confirm year
    width: 1600,
    height: 1200,
    color: "#1f1c18",
    featured: true,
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

    {
    id: "garuda-ddc-2025",
    src: "/images/gallery/competitions/DDC Workshop 25-26.jpg",
    alt: "Team Garuda members at the DDC 2025 Workshop",
    caption: "Team Garuda members at the DDC 2025 Workshop",
    category: "competitions",
    year: 2026,
    width: 1200,
    height: 1599,
    color: "#5d6650",
    featured: true,
  },
  {
    id: "team-aircraft-flying-field",
    src: "/images/gallery/team-events/team-aircraft-flying-field-lg.webp",
    alt: "Large group standing behind a yellow-winged model aircraft on an open field",
    caption: "The team with the aircraft on the flying field",
    category: "team-events",
    width: 1600,
    height: 1200,
    color: "#a8c8d8",
  },
  {
    id: "thestral-addc-2023-24",
    src: "/images/gallery/competitions/thestral-addc-2023-24-lg.webp",
    alt: "Green quadrotor with ducted propellers on a landing pad",
    caption: "Thestral's quadrotor on the landing pad, ADDC 2023-24",
    category: "competitions",
    year: 2024,
    width: 1216,
    height: 775,
    color: "#f8f8f8",
  },
  {
    id: "thestral-addc-2024-25",
    src: "/images/gallery/competitions/thestral-addc-2024-25-lg.webp",
    alt: "Red quadrotor with white propeller guards on a landing pad",
    caption: "Thestral's quadrotor on the landing pad, ADDC 2024-25",
    category: "competitions",
    year: 2025,
    width: 1463,
    height: 880,
    color: "#b8b8c8",
  },
  {
    id: "thestral-addc-2024-25-winners",
    src: "/images/gallery/competitions/thestral-addc-2024-25-winners-lg.webp",
    alt: "Team holding trophies, certificates and a prize cheque with their quadrotor",
    caption: "Team Thestral, 1st place overall, ADDC 2024-25",
    category: "competitions",
    year: 2025,
    width: 1453,
    height: 1242,
    color: "#181818",
  },
  {
    id: "garuda-ddc-2024",
    src: "/images/gallery/competitions/garuda-ddc-2024-lg.webp",
    alt: "Team and officials on stage at an SAEINDIA award ceremony",
    caption: "Team Garuda at the DDC 2024",
    category: "competitions",
    year: 2024,
    width: 790,
    height: 592,
    color: "#c8c8b8",
  },
  {
    id: "team-red-aircraft",
    src: "/images/gallery/team-events/team-red-aircraft-lg.webp",
    alt: "Group posing around a red-winged model aircraft and its radio transmitter",
    caption: "The team with their red-winged aircraft",
    category: "team-events",
    year: 2025,
    width: 790,
    height: 605,
    color: "#b8b8a8",
  },
  {
    id: "twin-boom-aircraft-field",
    src: "/images/gallery/builds/twin-boom-aircraft-field-lg.webp",
    alt: "Blue and white twin-boom model aircraft on grass",
    caption: "Twin-boom aircraft on the field",
    category: "builds",
    year: 2026,
    width: 1050,
    height: 1080,
    color: "#989868",
  },
  {
    id: "garuda-field-2025",
    src: "/images/gallery/competitions/garuda-field-2025-lg.webp",
    alt: "Team in purple jerseys behind a red-winged aircraft",
    caption: "Team Garuda with the aircraft on the field",
    category: "competitions",
    year: 2025,
    width: 1600,
    height: 900,
    color: "#c8d8e8",
  },
  {
    id: "aircraft-faculty",
    src: "/images/gallery/team-events/aircraft-faculty-lg.webp",
    alt: "Members and faculty outside FCRIT with a white model aircraft",
    caption: "Members and faculty with the aircraft at FCRIT",
    category: "team-events",
    year: 2022,
    width: 839,
    height: 569,
    color: "#785858",
  },
  {
    id: "balsa-airframe",
    src: "/images/gallery/builds/balsa-airframe-lg.webp",
    alt: "Unpainted wooden model aircraft on a concrete floor",
    caption: "Balsa and plywood airframe with motor and propeller",
    category: "builds",
    width: 1600,
    height: 1194,
    color: "#c8d8d8",
  },
  {
    id: "aircraft-ready-field",
    src: "/images/gallery/competitions/aircraft-ready-field-lg.webp",
    alt: "Red-winged model aircraft standing on grass",
    caption: "Aircraft ready on the field",
    category: "competitions",
    year: 2025,
    width: 1600,
    height: 900,
    color: "#484848",
  },
];

export const FEATURED_GALLERY = GALLERY.filter((g) => g.featured).slice(0, 6);
