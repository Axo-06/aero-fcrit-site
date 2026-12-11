import { Link } from "react-router-dom";
import { cn } from "../../lib/utils.js";

// IMAGE: /images/logo/aero-fcrit-logo.png (transparent; replace with aero-fcrit-logo.svg when a vector exists)
const LOGO = "/images/logo/aero-fcrit-logo.png";

export function Logo({ className, withText = true }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Aero FCRIT home">
      <img src={LOGO} alt="" width="687" height="298" className="h-7 w-auto opacity-90 transition-opacity duration-300 group-hover:opacity-100 sm:h-8" />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.15rem] font-bold uppercase tracking-[0.06em] text-ink">Aero FCRIT</span>
          <span className="mt-1 hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-inkdim sm:block">UAV Design Club</span>
        </span>
      )}
    </Link>
  );
}
