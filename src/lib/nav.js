import { HAS_AIRBORNE } from "./airborne.js";
import { HAS_ALUMNI } from "./alumni.js";
import { HAS_POSTS } from "./blog.js";

/** Hides links to sections that have nothing published yet. */
export const isVisible = (n) => (!n.requiresPosts || HAS_POSTS) && (!n.requiresAlumni || HAS_ALUMNI) && (!n.requiresAirborne || HAS_AIRBORNE);
