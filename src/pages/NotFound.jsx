import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { Button } from "../components/ui/Button.jsx";
import { Container } from "../components/ui/Container.jsx";
import { AirfoilIcon } from "../components/art/AirfoilIcon.jsx";

export default function NotFound() {
  usePageMeta({ title: "Page not found" });
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div aria-hidden="true" className="bg-blueprint-fine absolute inset-0 mask-fade-y" />
      <Container className="relative">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="max-w-2xl">
          <p className="label flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" /> Error 404 · Off course
          </p>
          <h1 className="mt-6 font-display text-display-2xl font-extrabold uppercase">Lost signal.</h1>
          <p className="mt-6 max-w-md text-lede text-inkdim">
            This page doesn't exist or has moved. Head back to base and pick a new heading.
          </p>
          <AirfoilIcon className="mt-10 h-10 w-32 text-linecyan/50" />
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/">
                <ArrowLeft size={16} strokeWidth={1.5} /> Return to base
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/projects">View the fleet</Link>
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
