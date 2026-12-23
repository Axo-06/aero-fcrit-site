import files from "virtual:airborne-files";
import { AIRBORNE_INFO } from "../data/airborne.js";

export const AIRBORNE = { ...files, registerUrl: AIRBORNE_INFO.registerUrl };
export const HAS_AIRBORNE = AIRBORNE_INFO.show && !!(AIRBORNE.qr || AIRBORNE.brochure || AIRBORNE.registerUrl);
