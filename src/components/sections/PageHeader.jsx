import { motion } from "motion/react";
import { EASE } from "../../lib/motion.js";
import { Container } from "../ui/Container.jsx";
import { SectionIndex } from "../ui/Section.jsx";
import { MaskedLines } from "../ui/MaskedLines.jsx";

/** Inner-page header: index label, masked title, lede, blueprint backdrop. */
export default function PageHeader({ index, label, title, lede, children, titleClassName = "text-display-xl" }) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <header className="relative overflow-hidden border-b border-hairline pb-14 pt-32 md:pb-18 md:pt-40">
      <div aria-hidden="true" className="bg-blueprint-fine absolute inset-0 mask-fade-b" />
      <div aria-hidden="true" className="absolute inset-0 bg-vignette" />
      <Container className="relative">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <SectionIndex index={index} label={label} />
        </motion.div>
        <MaskedLines className={`mt-5 max-w-4xl font-display font-extrabold uppercase ${titleClassName}`} lines={lines} delay={0.05} />
        {lede && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="mt-6 max-w-2xl text-lede text-inkdim"
          >
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.45 }} className="mt-8">
            {children}
          </motion.div>
        )}
      </Container>
    </header>
  );
}
