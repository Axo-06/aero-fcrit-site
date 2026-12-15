// Division colour helpers: Team Garuda (fixed-wing) and Team Thestral (multirotor).
// Colours come from the --c-garuda / --c-thestral tokens (src/index.css).
// Class names are written out in full so Tailwind keeps them in the build.

/** "Team Garuda" | "Garuda" | "garuda" → "garuda" (same for Thestral), otherwise null */
export function divisionOf(team) {
  const t = String(team || "").toLowerCase();
  if (t.includes("garuda")) return "garuda";
  if (t.includes("thestral")) return "thestral";
  return null;
}

export const DIVISION_TEXT = { garuda: "text-garuda", thestral: "text-thestral" };
export const DIVISION_BG = { garuda: "bg-garuda", thestral: "bg-thestral" };

export const divisionText = (team, fallback = "text-linecyan") => DIVISION_TEXT[divisionOf(team)] || fallback;
export const divisionBg = (team, fallback = "bg-linecyan") => DIVISION_BG[divisionOf(team)] || fallback;
