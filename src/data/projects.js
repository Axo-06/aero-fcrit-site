// Fleet / projects. One object per airframe.
//
// Images live in /public/images/projects/<slug>/
//   cover.webp   1600x1000 (16:10)
//   01.webp ... 06.webp   any aspect, ~2000px long edge
// Missing files render as blueprint placeholders, so you can add photos later.
//
// Text fields
//   summary       one or two sentences — shown on cards and under the page title
//   description   array of paragraphs — the "Overview" section on the project page
//   highlights?   short bullet points shown beside the overview
//
// Values tagged  // FROM BUILD SHEET  come from the team's component list.
// Values tagged  // PLACEHOLDER       are invented. Replace before launch.

export const PROJECT_CATEGORIES = ["All", "Fixed-Wing", "Multirotor", "VTOL"];

export const PROJECTS = [
  {
    slug: "thestral-aerothon-2026-quadrotor",
    name: "AeroTHON 2026 Quadrotor",
    team: "Team Thestral",
    category: "Multirotor",
    year: 2026,
    status: "Competition winner",
    featured: true,
    summary:
      "Autonomous delivery quadrotor that took AIR 1 at SAE AeroTHON 2026 (Track 1). A Raspberry Pi 5 companion computer decodes ground markers at range to align and verify each drop, while a 360° LiDAR handles obstacle avoidance.",
    description: [
      "Built for the AeroTHON 2026 Rotorcraft Systems Challenge (Track 1, Aerial Surveillance and Rapid Delivery), the quadrotor had to find a marked drop zone autonomously, place a payload precisely and return, all under a 2 kg all-up-weight budget.",
      "A Raspberry Pi 5 with an AI HAT+ 2 runs alongside the CUAV 7-Nano flight controller. A downward HQ camera with an 8 mm lens reads ground markers from altitude, so the aircraft can align over the target and confirm it is delivering at the right location; a forward IMX708 camera covers the surroundings.",
      "The payload is lowered on a tether from a winch so the airframe never has to descend into the drop zone. The hook releases on ground contact with no active control, and the winch reels the line back in.",
      "The frame is a printed (SLS) centre body with carbon-fibre arms, carrying a 360° LDROBOT LiDAR for horizontal obstacle avoidance. Power comes from a custom 3S3P Molicel P30B Li-ion pack built by the team.",
    ],
    highlights: [
      "AIR 1, SAE AeroTHON 2026 (Track 1)",
      "Marker-based precision alignment",
      "Tethered winch delivery, passive release",
      "1.99 kg all-up weight",
    ],
    // IMAGE: /images/projects/thestral-aerothon-2026-quadrotor/cover.webp
    cover: "/images/projects/thestral-aerothon-2026-quadrotor/cover.webp",
    color: "#3d4a3a",
    specLine: { span: "450 mm", mtow: "1.99 kg", endurance: "18 min" }, // PLACEHOLDER values marked in specs below
    specs: [
      ["Configuration", "Quadrotor, X layout"],
      ["All-up weight", "1.99 kg (SLS frame)"], // FROM BUILD SHEET
      ["Motor-to-motor", "450 mm"], // PLACEHOLDER
      ["Motors", "4× RCINPOWER SmooX 2806.5 1350 KV"], // FROM BUILD SHEET
      ["Propellers", "9.4 × 4.3 in bi-blade"], // FROM BUILD SHEET
      ["Battery", "3S3P Li-ion, Molicel P30B, 9000 mAh"], // FROM BUILD SHEET
      ["Flight controller", "CUAV 7-Nano V2"], // FROM BUILD SHEET
      ["Companion computer", "Raspberry Pi 5 + AI HAT+ 2"], // FROM BUILD SHEET
      ["Sensing", "LDROBOT STL-19P LiDAR, downward HQ camera, forward IMX708"], // FROM BUILD SHEET
      ["Links", "433 MHz telemetry, ELRS 2.4 GHz RC, 4G (SIM7600G-H)"], // FROM BUILD SHEET
      ["Endurance", "18 min hover"], // PLACEHOLDER
    ],
    gallery: [
      { src: "/images/gallery/builds/thestral-quadrotor-aerothon-2026-lg.webp", width: 1280, height: 1706, alt: "Thestral quadrotor on grass at the AeroTHON 2026 field", caption: "Competition configuration" },
      { src: "/images/gallery/competitions/aerothon-2026-winners-lg.webp", width: 1280, height: 960, alt: "Team Thestral on stage at the AeroTHON 2026 valedictory ceremony", caption: "AIR 1, AeroTHON 2026" },
      // IMAGE: /images/projects/thestral-aerothon-2026-quadrotor/01.webp
      { src: "/images/projects/thestral-aerothon-2026-quadrotor/01.webp", width: 2000, height: 1333, alt: "Payload winch mechanism, close-up", caption: "Payload winch" },
      // IMAGE: /images/projects/thestral-aerothon-2026-quadrotor/02.webp
      { src: "/images/projects/thestral-aerothon-2026-quadrotor/02.webp", width: 2000, height: 1333, alt: "Avionics stack with companion computer", caption: "Avionics stack" },
    ],
  },
  {
    slug: "garuda-ddc-2026-fixed-wing",
    name: "DDC 2026 Fixed-Wing",
    team: "Team Garuda",
    category: "Fixed-Wing",
    year: 2026,
    status: "Competition winner",
    featured: true,
    summary:
      "Team Garuda's SAEISS DDC 2026 aircraft, which won AIR 1 overall and AIR 3 in Best CFD Analysis. A conventional high-wing layout sized for payload and stable low-speed handling.",
    description: [
      "Team Garuda's entry for SAEISS DDC 2026 took AIR 1 in Overall Performance and AIR 3 in Best CFD Analysis.", // REPLACE / extend
      "Write about the mission requirements, how the wing was sized, the CFD studies that shaped the final geometry, and what changed between the first and final flights.", // REPLACE
    ],
    highlights: ["AIR 1 Overall, SAEISS DDC 2026", "AIR 3 Best CFD Analysis"],
    // IMAGE: /images/projects/garuda-ddc-2026-fixed-wing/cover.webp
    cover: "/images/projects/garuda-ddc-2026-fixed-wing/cover.webp",
    color: "#2d3a52",
    specLine: { span: "1.8 m", mtow: "3.2 kg", endurance: "14 min" }, // PLACEHOLDER values marked in specs below
    specs: [
      ["Configuration", "High wing, conventional tail"],
      ["Wingspan", "1.8 m"], // PLACEHOLDER
      ["MTOW", "3.2 kg"], // PLACEHOLDER
      ["Airfoil", "Selig S1223"], // PLACEHOLDER
      ["Propulsion", "Electric tractor"], // PLACEHOLDER
      ["Construction", "Balsa ribs, carbon spar"], // PLACEHOLDER
      ["Endurance", "14 min"], // PLACEHOLDER
    ],
    gallery: [
      { src: "/images/gallery/builds/garuda-fixed-wing-dusk-lg.webp", width: 800, height: 1066, alt: "Blue and red fixed-wing aircraft on a field at dusk", caption: "Field day" },
      // IMAGE: /images/projects/garuda-ddc-2026-fixed-wing/01.webp
      { src: "/images/projects/garuda-ddc-2026-fixed-wing/01.webp", width: 2000, height: 1333, alt: "Wing structure during build", caption: "Wing build" },
      // IMAGE: /images/projects/garuda-ddc-2026-fixed-wing/02.webp
      { src: "/images/projects/garuda-ddc-2026-fixed-wing/02.webp", width: 2000, height: 1333, alt: "CFD pressure contour of the main wing", caption: "CFD study" },
    ],
  },
  {
    slug: "garuda-twin-boom-airframe",
    name: "Twin-Boom Airframe",
    team: "Team Garuda",
    category: "Fixed-Wing",
    year: 2025, // PLACEHOLDER
    status: "Flight tested", // PLACEHOLDER
    featured: true,
    summary:
      "Twin-boom layout with a central fuselage pod, used to evaluate boom stiffness, tail authority and payload-bay packaging.", // REPLACE: invented description, write the real story
    description: [
      "Describe why the twin-boom layout was chosen, what it was used to test, and what the team learned from flying it.", // REPLACE
    ],
    // IMAGE: /images/projects/garuda-twin-boom-airframe/cover.webp
    cover: "/images/projects/garuda-twin-boom-airframe/cover.webp",
    color: "#4d5a46",
    specLine: { span: "1.6 m", mtow: "2.4 kg", endurance: "12 min" }, // PLACEHOLDER values marked in specs below
    specs: [
      ["Configuration", "Twin-boom, central pod"],
      ["Wingspan", "1.6 m"], // PLACEHOLDER
      ["MTOW", "2.4 kg"], // PLACEHOLDER
      ["Propulsion", "Electric, single motor"], // PLACEHOLDER
      ["Endurance", "12 min"], // PLACEHOLDER
    ],
    gallery: [
      { src: "/images/gallery/builds/garuda-twin-boom-airframe-lg.webp", width: 1178, height: 870, alt: "Twin-boom fixed-wing aircraft on grass", caption: "Twin-boom airframe" },
    ],
  },
  {
    slug: "thestral-tilt-vtol",
    name: "Tri-Rotor Tilt VTOL",
    team: "Team Thestral",
    category: "VTOL",
    year: 2026,
    status: "Design study",
    featured: false,
    summary:
      "Hybrid VTOL concept for the AeroTHON 2026 Track 2 design challenge: two tilting front rotors and a fixed rear rotor, transitioning from hover to wing-borne cruise.",
    description: [
      "A design study for the AeroTHON 2026 Track 2 Hybrid VTOL challenge. Two front rotors tilt from vertical to horizontal to move from hover into wing-borne cruise, while a fixed rear rotor provides pitch control in hover.",
      "Add the transition strategy, sizing results and current status here.", // REPLACE
    ],
    // IMAGE: /images/projects/thestral-tilt-vtol/cover.webp
    cover: "/images/projects/thestral-tilt-vtol/cover.webp",
    color: "#1a342c",
    specLine: { span: "2.0 m", mtow: "6.5 kg", endurance: "40 min" }, // PLACEHOLDER values marked in specs below
    specs: [
      ["Configuration", "Tri-rotor, front tilt"], // FROM BUILD SHEET
      ["Front motors", "2× MN5008 340 KV, 18 × 6.1 in props"], // FROM BUILD SHEET
      ["Rear motor", "MN4006 380 KV, 16 × 5.4 in prop"], // FROM BUILD SHEET
      ["Battery", "6S4P Li-ion, Molicel P30B"], // FROM BUILD SHEET
      ["Wingspan", "2.0 m"], // PLACEHOLDER
      ["MTOW", "6.5 kg"], // PLACEHOLDER
    ],
    gallery: [
      // IMAGE: /images/projects/thestral-tilt-vtol/01.webp
      { src: "/images/projects/thestral-tilt-vtol/01.webp", width: 2000, height: 1250, alt: "CAD render of the tilt-rotor VTOL", caption: "CAD render" },
    ],
  },
  {
    slug: "thestral-addc-quadrotor",
    name: "ADDC Quadrotor",
    team: "Team Thestral",
    category: "Multirotor",
    year: 2025,
    status: "Competition winner",
    featured: false,
    summary:
      "Team Thestral's SAEISS ADDC platform: AIR 1 overall in 2025, and AIR 1 in Safe Design System in 2026.", // REPLACE: confirm which airframe each season used
    description: [
      "Team Thestral's platform for SAEISS ADDC, the autonomous drone development competition: AIR 1 overall in 2025 and AIR 1 in Safe Design System in 2026.", // REPLACE / confirm
      "Describe the mission, the autonomy stack and the safety features that earned the Safe Design award.", // REPLACE
    ],
    // IMAGE: /images/projects/thestral-addc-quadrotor/cover.webp
    cover: "/images/projects/thestral-addc-quadrotor/cover.webp",
    color: "#5a5a58",
    specLine: { span: "550 mm", mtow: "2.6 kg", endurance: "15 min" }, // PLACEHOLDER values marked in specs below
    specs: [
      ["Configuration", "Quadrotor, X layout"],
      ["Motor-to-motor", "550 mm"], // PLACEHOLDER
      ["MTOW", "2.6 kg"], // PLACEHOLDER
      ["Endurance", "15 min"], // PLACEHOLDER
    ],
    gallery: [
      { src: "/images/gallery/workshop/thestral-design-review-lg.webp", width: 800, height: 1066, alt: "Team members with faculty behind a quadrotor on a lab bench", caption: "Design review with faculty" },
    ],
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
