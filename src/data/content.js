// Smaller content blocks carried over from the previous site:
// FAQ, sponsorship tiers and news items.

export const FAQ = [
  {
    q: "Do I need prior flying or engineering experience to join?",
    a: "No. We welcome complete beginners and pair you with an experienced lead on your first build.",
  },
  {
    q: "Which division should I join?",
    a: "It depends on your skills and interests, and on availability in each division at the time you join.",
  },
  {
    q: "How much time does the club expect per week?",
    a: "Around 8–10 hours per week, which can rise close to competitions and deadlines.",
  },
  {
    q: "Is there a membership fee?",
    a: "Yes. The ₹3,000 membership fee keeps the club running and funds components for builds.",
  },
  {
    q: "How can my company sponsor the club?",
    a: "Write to aerofcrit0@gmail.com or use the contact form, and our team will send sponsorship details and partnership options.",
  },
  {
    q: "I graduated. How do I stay involved as an alum?",
    a: "Reach out through the contact form. We'd love to stay in touch.",
  },
];

export const SPONSOR_DECK = "/sponsors/AERO-FCRIT-Sponsorship-Deck.pdf";

export const SPONSOR_TIERS = [
  {
    name: "Technical Partner",
    range: "₹25,000 – ₹50,000",
    featured: true,
    perks: [
      "Logo placement on UAV platforms (drones and planes)",
      "Recognition as Official Components Partner in all club communications",
      "Sponsor components integrated in competition UAVs (ADDC / DDC)",
      "Product showcase posts and reels featuring UAV builds",
      "Promotion during Aero FCRIT technical events",
      "All benefits of Outreach Partner",
    ],
  },
  {
    name: "Outreach Partner",
    range: "₹15,000 – ₹30,000",
    perks: [
      "On-campus seminar or workshop opportunity",
      "Pamphlet distribution and help desk during college events",
      "Logo on event banners",
      "1–2 dedicated social media posts",
      "All benefits of Associate Partner",
    ],
  },
  {
    name: "Associate Partner",
    range: "₹8,000 – ₹15,000",
    perks: [
      "Logo on social media and the team website",
      "Mentions in Instagram posts and stories",
      "Acknowledgement in technical presentations and reports",
    ],
  },
];

// Current sponsors / partners. Add { name, logo, href } objects.
// Logos are stored in public/sponsors/ and referenced from the site root.
export const SPONSORS = [
  { name: "360 Cap Creator", logo: "/sponsors/360%20Cap%20Creator.jpg", url: "https://360capcreator.com/" },
  { name: "ANSYS", logo: "/sponsors/Ansys.png",url: "https://www.ansys.com/" },
  { name: "Artsgram", logo: "/sponsors/Artsgram.jpg" },
  { name: "Direlectronics", logo: "/sponsors/Direlectronics.webp", url: "https://directronics.in/" },
  { name: "EasyEDA", logo: "/sponsors/EasyEDA.jpg", url: "https://easyeda.com/" },
  { name: "JLC3DP", logo: "/sponsors/JLC3DP.jpg", url: "https://jlc3dp.com/" },
  { name: "Oerlikon Balzers", logo: "/sponsors/Oerlikon-Balzers.jpg", url: "https://www.oerlikon.com/balzers/in/en/" },
  { name: "OnlyScrews", logo: "/sponsors/OnlyScrews.avif", url: "https://onlyscrews.in/" },
  { name: "SolidWorks", logo: "/sponsors/solidworks.svg", url: "https://www.solidworks.com" }
];

export const NEWS_CATEGORIES = ["All", "Competitions", "Builds", "Sponsorship", "Events"];

export const NEWS = [
  {
    title: "AIRBORNE 2K27 is live: register for our three-day UAV workshop, 28–30 January 2027",
    category: "Events",
    date: "Dec 2026",
  },
  {
    title: "Team Garuda secures AIR 1 in Overall Performance (Regular) and Rank 3 in CFD Analysis at SAEISS DDC 2026",
    category: "Competitions",
    date: "Nov 2026",
  },
  {
    title: "Team Thestral secures AIR 1 at SAE AeroTHON 2026 and a cash prize of ₹1,75,000",
    category: "Competitions",
    date: "Nov 2026",
  },
];
