import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT, NAV, NAV_SECONDARY, SITE, DIVISIONS } from "../../data/site.js";
import { Container } from "../ui/Container.jsx";
import { Logo } from "./Logo.jsx";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-hangardeep">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 opacity-40 mask-fade-b" />
      <Container className="relative">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-inkdim">
              The aeromodelling and UAV design club of {SITE.institute}. Two divisions, one hangar:
              {" "}
              {DIVISIONS.map((d) => d.name).join(" and ")}.
            </p>
            <p className="label mt-8 text-linecyan/80">{SITE.coords}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="label mb-4 text-ink">Explore</p>
              <ul className="space-y-2.5">
                {NAV.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-inkdim transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-4 text-ink">Club</p>
              <ul className="space-y-2.5">
                {NAV_SECONDARY.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-inkdim transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={CONTACT.opsPortal} className="inline-flex items-center gap-1 text-sm text-inkdim transition-colors hover:text-ink">
                    Member portal <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          <div className="md:col-span-3">
            <p className="label mb-4 text-ink">Contact</p>
            <a href={`mailto:${CONTACT.email}`} className="text-sm text-ink underline-offset-4 hover:text-brass hover:underline">
              {CONTACT.email}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-inkdim">{CONTACT.address}</p>
            <ul className="mt-5 flex gap-5">
              {CONTACT.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="label inline-flex items-center gap-1 hover:text-ink">
                    {s.label} <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the bottom edge */}
        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
          <p className="translate-y-[18%] text-center font-display text-[22vw] font-extrabold uppercase leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(241,236,221,0.08)] lg:text-[17rem]">
            Aero FCRIT
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-hairline py-6 text-xs text-inkdim/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.name}. Student-run since {SITE.founded}.</p>
          <p className="font-mono uppercase tracking-[0.14em]">{SITE.instituteShort}</p>
        </div>
      </Container>
    </footer>
  );
}
