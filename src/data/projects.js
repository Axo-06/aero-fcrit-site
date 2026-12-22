// Fleet / projects. One object per airframe.
//
// Images live in /public/images/projects/<slug>/; use each file's actual name.
// Missing files render as blueprint placeholders, so you can add photos later.
//
// Text fields
//   summary       one or two sentences — shown on cards and under the page title
//   description   array of paragraphs — the "Overview" section on the project page
//   highlights?   short bullet points shown beside the overview
//
// 3D CAD model (optional) — see docs/CAD-MODELS.md
//   modelUrl       path to a .glb / .gltf / .stl / .obj in /public/models/
//                  If the file isn't there yet (or modelUrl is null) the page shows the cover image
//                  with a "CAD model in preparation" note and an optional placeholder preview.
//   modelUpAxis?   "z" for CAD exports that load lying on their side (SolidWorks / Fusion / Onshape STL, OBJ); default "y"
//   modelRotation? [x, y, z] degrees applied after modelUpAxis, e.g. [0, 180, 0] if the nose points backwards
//   modelCaption?  one line shown under the viewer, e.g. "Fusion 360 assembly, simplified for web"
//
// Values tagged  // FROM BUILD SHEET  come from the team's component list.
// Unverified values are set to TBD: the site shows a muted "TBD" (hover: "being verified")
// instead of a number. Replace TBD with the real value once the team confirms it.
// Never put an estimated number here: judges read these.

export const PROJECT_CATEGORIES = ["All", "Fixed-Wing", "Multirotor"];

/** Marker for a spec the team hasn't verified yet. */
export const TBD = "TBD";

export const PROJECTS = [
  {
    slug: "thestral-aerothon-2026-quadrotor",
    name: "AeroTHON 2026",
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
    cover: "/images/projects/thestral-aerothon-2026-quadrotor/cover.webp",
    modelUrl: "/models/thestral.glb", // drop the export at public/models/thestral.glb (or change the path/extension)
    color: "#3d4a3a",
    specLine: { span: "470 mm", mtow: "1.99 kg", endurance: TBD },
    specs: [
      ["Configuration", "Quadrotor, X layout"],
      ["All-up weight", "1.99 kg (SLS frame)"], // FROM BUILD SHEET
      ["Motor-to-motor", "470 mm"], // CONFIRM: the card previously said 450 mm
      ["Motors", "4× RCINPOWER SmooX 2806.5 1350 KV"], // FROM BUILD SHEET
      ["Propellers", "9.4 × 4.3 in bi-blade"], // FROM BUILD SHEET
      ["Battery", "3S3P Li-ion, Molicel P30B, 9000 mAh"], // FROM BUILD SHEET
      ["Flight controller", "CUAV 7-Nano V2"], // FROM BUILD SHEET
      ["Companion computer", "Raspberry Pi 5 + AI HAT+ 2"], // FROM BUILD SHEET
      ["Sensing", "LDROBOT STL-19P LiDAR, downward HQ camera, forward IMX708"], // FROM BUILD SHEET
      ["Links", "433 MHz telemetry, ELRS 2.4 GHz RC, 4G (SIM7600G-H)"], // FROM BUILD SHEET
      ["Endurance", TBD], // flight-test value pending
    ],
    gallery: [
      { src: "/images/gallery/builds/thestral-quadrotor-aerothon-2026-lg.webp", width: 1200, height: 1599, alt: "Thestral quadrotor on grass at the AeroTHON 2026 field", caption: "Competition configuration" },
      { src: "/images/gallery/competitions/aerothon-2026-winners-lg.webp", width: 1280, height: 960, alt: "Team Thestral on stage at the AeroTHON 2026 valedictory ceremony", caption: "AIR 1, AeroTHON 2026" },
      { src: "/images/projects/thestral-aerothon-2026-quadrotor/aerothon-field-lg.webp", width: 1200, height: 1600, alt: "Thestral quadrotor beneath the AeroTHON 2026 event arch", caption: "AeroTHON 2026 field" },
      // ADD when the photo exists: /images/projects/thestral-aerothon-2026-quadrotor/02.webp ("Avionics stack")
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
      "Team Garuda's SAEISS DDC 2026 aircraft, which won AIR 1 overall and AIR 3 in Best CFD Analysis.",
    description: [
      "Team Garuda's entry for SAEISS DDC 2026 took AIR 1 in Overall Performance and AIR 3 in Best CFD Analysis.", // REPLACE / extend
    ],
    highlights: ["AIR 1 Overall, SAEISS DDC 2026", "AIR 3 Best CFD Analysis"],
    cover: "/images/projects/garuda-ddc-2026-fixed-wing/cover.webp",
    modelUrl: "/models/garuda.glb", // drop the export at public/models/garuda.glb (or change the path/extension)
    color: "#2d3a52",
    specLine: { span: TBD, mtow: TBD, endurance: TBD },
    specs: [
      ["Configuration", TBD], // was "High wing, conventional tail", but the cover photo shows a low-mounted wing: confirm
      ["Wingspan", TBD],
      ["MTOW", TBD],
      ["Airfoil", TBD],
      ["Propulsion", TBD],
      ["Construction", TBD],
      ["Endurance", TBD],
    ],
    gallery: [
      { src: "/images/gallery/builds/garuda-fixed-wing-dusk-lg.webp", width: 800, height: 1066, alt: "Blue and red fixed-wing aircraft on a field at dusk", caption: "Field day" },
      // ADD when the photos exist (with real captions):
      //   /images/projects/garuda-ddc-2026-fixed-wing/01.webp  (wing build)
      //   /images/projects/garuda-ddc-2026-fixed-wing/02.webp  (CFD result)
    ],
  },
  {
    slug: "garuda-twin-boom-airframe",
    name: "Twin-Boom Airframe",
    team: "Team Garuda",
    category: "Fixed-Wing",
    year: null, // TBD: shown as "Year TBD"
    status: "Details TBD",
    featured: true,
    summary:
      "Team Garuda's twin-boom fixed-wing airframe with a central fuselage pod. Full write-up and specifications coming soon.",
    // WRITE: why the twin-boom layout was chosen, what it tested, what the team learned (one paragraph per string)
    description: [],
    // IMAGE: /images/projects/garuda-twin-boom-airframe/cover.webp
    cover: "/images/projects/garuda-twin-boom-airframe/cover.webp",
    modelUrl: null, // e.g. "/models/<slug>.glb"
    color: "#4d5a46",
    specLine: { span: TBD, mtow: TBD, endurance: TBD },
    specs: [
      ["Configuration", "Twin-boom, central pod"],
      ["Wingspan", TBD],
      ["MTOW", TBD],
      ["Propulsion", TBD],
      ["Endurance", TBD],
    ],
    gallery: [
      { src: "/images/gallery/builds/garuda-twin-boom-airframe-lg.webp", width: 1178, height: 870, alt: "Twin-boom fixed-wing aircraft on grass", caption: "Twin-boom airframe" },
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
      // WRITE: the mission, the autonomy stack and the safety features behind the Safe Design award
    ],
    // IMAGE: /images/projects/thestral-addc-quadrotor/ADDC%2024-25.jpeg
    cover: "/images/projects/thestral-addc-quadrotor/ADDC%2024-25.jpeg",
    modelUrl: null, // e.g. "/models/<slug>.glb"
    color: "#5a5a58",
    specLine: { span: "468 mm", mtow: "1.8 kg", endurance: TBD },
    specs: [
      ["Configuration", "Quadrotor, X layout"],
      ["Motor-to-motor", "468 mm diagonal (331 mm between adjacent motors)"], // FROM DRAWING ADDC2025024
      ["All-up weight", "1.8 kg"], // FROM DRAWING ADDC2025024
      ["Materials", "Carbon fibre, PLA, Aeroply, aluminium"], // FROM DRAWING ADDC2025024
      ["Safety features", "Propeller guards (Ø340 mm), landing legs"], // FROM DRAWING ADDC2025024
      ["Payload", "Payload claw under the centre body"], // FROM DRAWING ADDC2025024
      ["Battery", "GNB 4000 mAh 4S 70/140C LiPo"], // FROM WEIGHT TABLE
      ["Flight controller", "Pixhawk 6C"], // FROM WEIGHT TABLE
      ["Companion computer", "Raspberry Pi 5, 8 GB"], // FROM WEIGHT TABLE
      ["Motors", "SunnySky X2212 KV980 V3"], // FROM WEIGHT TABLE
      ["Propellers", "9 × 4.7 in"], // FROM WEIGHT TABLE
      ["Endurance", TBD],
    ],
    // Component weight & balance table (from the CAD weight sheet).
    // weight in grams, distance from datum in mm, moment in kg·mm (as given on the sheet).
    components: [
      { element: "Battery", spec: "GNB 4000 mAh 4S 70/140C LiPo Battery", weight: 331, distance: 0, moment: 0 },
      { element: "GPS", spec: "HEX Here 3+ CAN GNSS Module", weight: 52, distance: 64.5, moment: 3.35 },
      { element: "Flight Controller", spec: "Pixhawk 6c", weight: 59.3, distance: 36.5, moment: 2.16 },
      { element: "Companion Comp.", spec: "Raspberry Pi 5 Model 8GB", weight: 70, distance: 36.5, moment: 4.85 },
      { element: "PDB", spec: "Power Distribution Board - PM 07", weight: 45, distance: 0, moment: 0 },
      { element: "FPV Cam", spec: "Caddx Ratel 2 1/1.8\" 1200TVL 2.1mm Camera", weight: 6, distance: 3, moment: 0.02 },
      { element: "Detection Cam", spec: "Raspberry Pi Camera Module 3 Wide", weight: 10, distance: 36.5, moment: 0.37 },
      { element: "ESC", spec: "ReadyToSky 45A BLHeli_S", weight: 20, distance: 36.5, moment: 0.73 },
      { element: "Motor", spec: "SunnySky X2212 KV980 V3", weight: 57, distance: 36.5, moment: 0.14 },
      { element: "VTX", spec: "VTX TS835", weight: 5.6, distance: 36.5, moment: 0.2 },
      { element: "Propeller", spec: "Propellers (9 X 4.7)", weight: 10, distance: 30, moment: 0.3 },
      { element: "Portable Hotspot", spec: "WIFI DONGLE", weight: 89, distance: 0, moment: 0 },
    ],
    gallery: [
      { src: "/images/gallery/workshop/thestral-design-review-lg.webp", width: 800, height: 1066, alt: "Team members with faculty behind a quadrotor on a lab bench", caption: "Design review with faculty" },
    ],
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
