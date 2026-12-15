import { TBD } from "../../data/projects.js";

/**
 * A spec value from src/data/projects.js. Unverified values (TBD) render as a muted
 * "TBD" with an explanation for hover and screen readers, never as a number.
 */
export function SpecValue({ value }) {
  if (value === TBD) {
    return (
      <span className="text-inkdim" title="Being verified by the team">
        TBD<span className="sr-only"> (being verified by the team)</span>
      </span>
    );
  }
  return value || "—";
}

/** Project year, or "Year TBD" when not confirmed. */
export const yearLabel = (year) => (year ? String(year) : "Year TBD");
