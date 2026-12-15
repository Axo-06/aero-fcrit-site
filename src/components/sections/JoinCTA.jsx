import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button.jsx";
import { Container } from "../ui/Container.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { Magnetic } from "../ui/Magnetic.jsx";
import { Reveal } from "../ui/Reveal.jsx";

export default function JoinCTA() {
  return (
    <section className="py-18 md:py-24">
      <Container>
        <Reveal>
          <div className="surface relative overflow-hidden rounded-[6px] px-6 py-14 sm:px-10 md:px-14 md:py-20">
            <div aria-hidden="true" className="bg-blueprint-fine absolute inset-0 opacity-60 mask-fade-y" />
            <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brass/10 blur-3xl" />
            <CornerMarks inset={14} />
            <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="label text-linecyan">Recruitment · All branches</p>
                <h2 className="mt-4 text-display-xl uppercase">
                  Build something <span className="text-brass">that flies.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lede text-inkdim">
                  No prior experience needed. Join a division, get paired with a lead on your first build, and fly at
                  national competitions.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch">
                <Magnetic className="flex">
                  <Button asChild size="lg" className="w-full">
                    <Link to="/contact?type=general">
                      Apply to join <ArrowRight size={16} strokeWidth={1.5} />
                    </Link>
                  </Button>
                </Magnetic>
                <Button asChild size="lg" variant="secondary">
                  <Link to="/sponsors">Sponsor the club</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
