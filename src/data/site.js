// Global site settings, navigation and contact details.
// Everything here is plain data: edit freely, no component changes needed.

export const SITE = {
  name: "Aero FCRIT",
  tagline: "Aeromodelling & UAV Design Club",
  description:
    "Aero FCRIT is the aeromodelling and UAV design club at Fr. C. Rodrigues Institute of Technology, Vashi. Students design, build and flight-test fixed-wing aircraft and autonomous multirotors.",
  // REPLACE: production domain (used for canonical + OG URLs). Taken from the old sitemap placeholder.
  url: "https://aerofcrit.vercel.app",
  ogImage: "/og/og-image.jpg",
  institute: "Fr. C. Rodrigues Institute of Technology",
  instituteShort: "FCRIT, Vashi, Navi Mumbai",
  founded: 2019,
  // REPLACE (approximate): campus coordinates shown as a decorative mono label
  coords: "19.07° N  72.99° E",
};

export const CONTACT = {
  email: "aerofcrit0@gmail.com",
  address: "AX-316C, FCRIT, Sector 9A, Vashi, Navi Mumbai 400703", // REPLACE: confirm sector/PIN
  room: "AX-316C",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/aero_fcrit/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/aero-fcrit" },
  ],
  // Existing internal operations portal linked from the old navbar
  opsPortal: "https://aerofcritops.vercel.app/",
};

// Primary navigation: kept short so visitors can choose quickly (Hick's law).
// `NAV_SECONDARY` sits under "More" on desktop, in a second group on mobile, and in the footer.
// `requiresPosts` items are hidden until at least one blog post is published.
export const NAV = [
  { to: "/airborne", label: "Airborne 2K27", requiresAirborne: true, highlight: true },
  { to: "/projects", label: "Fleet" },
  { to: "/achievements", label: "Record" },
  { to: "/team", label: "Team" },
  { to: "/sponsors", label: "Sponsors" },
];

export const NAV_SECONDARY = [
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog", requiresPosts: true },
  { to: "/alumni", label: "Alumni", requiresAlumni: true },
  { to: "/news", label: "News" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

// Latest headline (shown as a status line in the hero)
export const LATEST = {
  label: "Live now",
  text: "AIRBORNE 2K27 registrations are open · 28–30 January",
  to: "/airborne",
};

export const FACULTY = [
  { name: "Prof. Afzal Ansari", role: "Faculty Advisor", dept: "Mechanical Engineering" },
  { name: "Dr. Shushil Thale", role: "Faculty Advisor", dept: "Electrical Engineering" },
];

export const DIVISIONS = [
  {
    id: "garuda",
    name: "Team Garuda",
    kind: "Fixed-Wing Division",
    since: 2019,
    text: "Large-format fixed-wing aircraft: lift optimisation, structural integrity, payload capacity and high-speed stability. Competes at SAEISS DDC.",
  },
  {
    id: "thestral",
    name: "Team Thestral",
    kind: "Multirotor Division",
    since: 2022,
    text: "Autonomous multirotor systems: precision hover, flight-controller tuning, custom frames and mission payload deployment. Competes at SAEISS ADDC and SAE AeroTHON.",
  },
];

export const CAPABILITIES = [
  {
    index: "01",
    title: "Design",
    text: "Sizing, airfoil selection, CAD and CFD before a single cut. Every configuration is justified on paper first.",
    points: ["Conceptual sizing", "CAD assemblies", "CFD / FEA"],
  },
  {
    index: "02",
    title: "Build",
    text: "In-house fabrication: composite and balsa airframes, 3D-printed structures, wiring looms and payload mechanisms.",
    points: ["Composites & balsa", "SLS / FDM parts", "Harness & power"],
  },
  {
    index: "03",
    title: "Flight Test",
    text: "Structured test cards, log review and PID tuning. We fly, read the data, and fly again.",
    points: ["Test cards", "Log analysis", "Autonomy trials"],
  },
  {
    index: "04",
    title: "Research",
    text: "Companion-computer autonomy, computer vision for precision landing, and documented build knowledge for the next batch.",
    points: ["Onboard compute", "Vision & LiDAR", "Open build logs"],
  },
];

export const PROCESS = [
  { index: "01", title: "Concept", text: "Mission requirements, constraints and a weight budget." },
  { index: "02", title: "CAD", text: "Parametric geometry, structural layout and CFD iterations." },
  { index: "03", title: "Fabrication", text: "Airframe, avionics integration and bench testing." },
  { index: "04", title: "Flight Test", text: "Staged envelope expansion, logs, tune and repeat." },
];

export const PRINCIPLES = [
  { title: "Build first", text: "We learn aerodynamics and controls by building airframes, not just simulating them." },
  { title: "Student run", text: "Every design, test flight and repair is planned and executed by club members." },
  { title: "Open knowledge", text: "Build logs, failures and fixes are documented so the next batch starts ahead." },
];
