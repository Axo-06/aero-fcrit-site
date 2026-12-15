// Competition record — carried over verbatim from the previous site.
// Add a season by adding an object to RECORDS; stats on every page recompute.
//
// Fields: team ("Garuda" | "Thestral"), title, rank, subRanks?, prize?,
//         isMajorVictory, category, text,
//         image  → /images/achievements/<year>-<team>-<event>.webp (1200x800, 3:2)
//
// Every result already has an image path. Drop a file with that exact name into
// public/images/achievements/ and it appears on the card. If the file doesn't
// exist, the card simply shows no image: no placeholder.

export const RECORDS = [
  {
    year: "2026",
    entries: [
      {
        team: "Thestral",
        title: "SAE AeroThon",
        rank: "AIR 1 (1st Place)",
        prize: "₹1,75,000 INR",
        isMajorVictory: true,
        category: "Autonomous Multirotors",
        text: "Secured Rank 1 overall for national finish in manual and autonomous delivery challenges.",
        image: "/images/achievements/2026-thestral-aerothon.webp"
      },
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 1 (1st Place)",
        subRanks: [
          "AIR 3 in Best CFD Analysis"
        ],
        prize: "₹1,00,000 INR",
        isMajorVictory: true,
        category: "Fixed-Wing Design",
        text: "Secured Rank 1 overall along with a top-3 rank in Best CFD Analysis for custom fixed-wing aircraft platform design and flight testing.",
        image: "/images/achievements/2026-garuda-ddc.webp"
      },
      {
        team: "Garuda",
        title: "AmiTech 2026 Project Competition",
        rank: "AIR 1 (1st Place)",
        prize: "₹20,000 INR",
        isMajorVictory: true,
        category: "Fixed-Wing Design",
        text: "Secured Rank 1 overall for custom fixed-wing aircraft platform design and flight testing.",
        image: "/images/achievements/2026-garuda-amitech.webp"
      },
      {
        team: "Thestral",
        title: "SAEISS Autonomous Drone Development Competition (ADDC)",
        rank: "AIR 5 Overall",
        subRanks: [
          "AIR 1 in Safe Design System"
        ],
        prize: "₹5,000 INR",
        isMajorVictory: true,
        category: "Autonomous Multirotors",
        text: "Awarded Rank 1 in Safe Design System alongside a top-5 overall national finish in autonomous delivery challenges.",
        image: "/images/achievements/2026-thestral-addc.webp"
      },
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 7 Overall",
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Achieved 7th All India Rank in overall national competition standings.",
        image: "/images/achievements/2026-garuda-ddc-2.webp"
      },
      {
        team: "Thestral",
        title: "Datta Meghe ElectroWiz Competition",
        rank: "1st Place",
        isMajorVictory: true,
        category: "Avionics & Signal Processing",
        text: "Won 1st Place for custom autonomous flight control hardware and signal processing.",
        image: "/images/achievements/2026-thestral-electrowiz.webp"
      }
    ]
  },
  {
    year: "2025",
    entries: [
      {
        team: "Thestral",
        title: "SAEISS Autonomous Drone Development Competition (ADDC)",
        rank: "AIR 1 Overall",
        subRanks: [
          "AIR 3 in Safe Design System"
        ],
        prize: "₹50,000 INR",
        isMajorVictory: true,
        category: "Autonomous Multirotors",
        text: "National Champions — Claimed All India Rank 1 Overall along with the Safe Design System podium award.",
        image: "/images/achievements/2025-thestral-addc.webp"
      },
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 5 Overall",
        subRanks: [
          "AIR 3 in Best CFD Analysis",
          "AIR 4 in Technical Presentation",
          "AIR 8 in Innovation"
        ],
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Secured top rankings across Aerodynamic CFD Analysis, Technical Presentation, and Innovation.",
        image: "/images/achievements/2025-garuda-ddc.webp"
      }
    ]
  },
  {
    year: "2024",
    entries: [
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 9 Overall",
        subRanks: [
          "AIR 2 in Best CFD Analysis"
        ],
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Secured All India Rank 2 in Aerodynamic CFD Analysis and AIR 9 in Overall Performance.",
        image: "/images/achievements/2024-garuda-ddc.webp"
      },
      {
        team: "Thestral",
        title: "SAEISS Autonomous Drone Development Competition (ADDC)",
        rank: "AIR 7 Overall",
        isMajorVictory: false,
        category: "Autonomous Multirotors",
        text: "Ranked 7th nationally in autonomous multirotor delivery and mission tests.",
        image: "/images/achievements/2024-thestral-addc.webp"
      },
      {
        team: "Thestral",
        title: "IIT Roorkee Cognizance",
        rank: "AIR 3 Overall",
        isMajorVictory: false,
        category: "Aeromodelling",
        text: "Podium rank (3rd Place overall) at the IIT Roorkee national technical festival.",
        image: "/images/achievements/2024-thestral-iit-roorkee-cognizance.webp"
      }
    ]
  },
  {
    year: "2023",
    entries: [
      {
        team: "Thestral",
        title: "SAEISS Autonomous Drone Development Competition (ADDC)",
        rank: "AIR 1 Overall",
        prize: "₹1,00,000 INR",
        isMajorVictory: true,
        category: "Autonomous Multirotors",
        text: "Inaugural Season Champions — Took All India Rank 1 Overall and Grand Prize during Team Thestral's debut season.",
        image: "/images/achievements/2023-thestral-addc.webp"
      },
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 6 Overall",
        subRanks: [
          "AIR 3 in Technical Report Presentation"
        ],
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Secured AIR 3 in Technical Report Presentation and AIR 6 in Best Overall Performance.",
        image: "/images/achievements/2023-garuda-ddc.webp"
      }
    ]
  },
  {
    year: "2022",
    entries: [
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "AIR 10 Overall",
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Broke into the national top 10 with All India Rank 10 in Overall Performance.",
        image: "/images/achievements/2022-garuda-ddc.webp"
      }
    ]
  },
  {
    year: "2021",
    entries: [
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "2nd Runner-Up",
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Awarded 2nd Runner-Up in the Technical Report Presentation round.",
        image: "/images/achievements/2021-garuda-ddc.webp"
      }
    ]
  },
  {
    year: "2020",
    entries: [
      {
        team: "Garuda",
        title: "SAEISS Drone Development Competition (DDC)",
        rank: "47th Overall",
        subRanks: [
          "5th in Technical Presentation",
          "16th in Design Report"
        ],
        isMajorVictory: false,
        category: "Fixed Wings",
        text: "Club inaugural competition run — Built foundational performance data across presentation and design reports.",
        image: "/images/achievements/2020-garuda-ddc.webp"
      }
    ]
  }
];

export function parsePrize(str) {
  if (!str) return 0;
  const digits = str.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

const ALL = RECORDS.flatMap((y) => y.entries.map((e) => ({ ...e, year: y.year })));

export const RECORD_STATS = {
  entries: ALL.length,
  air1: ALL.filter((e) => /AIR 1\b|1st Place/.test(e.rank)).length,
  prize: ALL.reduce((s, e) => s + parsePrize(e.prize), 0),
  seasons: RECORDS.length,
  firstSeason: RECORDS[RECORDS.length - 1].year,
};

// Headline results for the home page
export const HIGHLIGHTS = ALL.filter((e) => e.isMajorVictory).slice(0, 4);

// Headline prize-money figure shown on the home page and the Achievements page.
// Set by the club (not computed), so it can include awards not itemised above.
// `lakh` drives the count-up animation; `text` is what's displayed.
export const PRIZE_HEADLINE = { lakh: 4.5, text: "₹4.5L+" };

export const formatINR = (n) => "₹" + new Intl.NumberFormat("en-IN").format(n);
