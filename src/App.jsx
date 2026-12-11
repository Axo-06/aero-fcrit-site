import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "motion/react";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import PageTransition from "./components/layout/PageTransition.jsx";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import { EASE } from "./lib/motion.js";

const Home = lazy(() => import("./pages/Home.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Team = lazy(() => import("./pages/Team.jsx"));
const Achievements = lazy(() => import("./pages/Achievements.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Sponsors = lazy(() => import("./pages/Sponsors.jsx"));
const News = lazy(() => import("./pages/News.jsx"));
const FAQ = lazy(() => import("./pages/FAQ.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <span className="label animate-status-pulse">Loading</span>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <PageTransition key={location.pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/fleet" element={<Navigate to="/projects" replace />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/team" element={<Team />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/about" element={<About />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/news" element={<News />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.7 }}>
        <a
          href="#main"
          className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-[3px] bg-brass px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-hangardeep transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1} className="min-h-[100dvh] outline-none">
          <AnimatedRoutes />
        </main>
        <Footer />
      </MotionConfig>
    </BrowserRouter>
  );
}
