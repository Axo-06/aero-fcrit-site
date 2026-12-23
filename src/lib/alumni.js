import { ALUMNI } from "virtual:alumni";

export { ALUMNI };
export const HAS_ALUMNI = ALUMNI.length > 0;
export const jobLine = (a) => [a.role, a.company].filter(Boolean).join(" · ");
export const batchLine = (a) => [a.batch && `Batch of ${a.batch}`, a.division].filter(Boolean).join(" · ");
