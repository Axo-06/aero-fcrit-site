import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "motion/react";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import PageTransition from "./components/layout/PageTransition.jsx";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import CommandPalette from "./components/command/CommandPalette.jsx";
import { Toaster } from "./components/ui/Toast.jsx";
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
const Blog = lazy(() => import("./pages/Blog.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));
// Design review only: palette switcher over the full proposed homepage (noindex, not linked)
const ThemePreview = lazy(() => import("./pages/ThemePreview.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <span className="label animate-status-pulse">Loading</span>
    </div>
  );
}

/** After a route change, scroll to #hash targets (e.g. /projects/x#cad) once the page has rendered. */
function useHashScroll(location) {
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    let tries = 0;
    let timer;
    // wait for the outgoing page's exit animation (0.25s) so we don't match an element on the old page
    const start = setTimeout(() => {
      timer = setInterval(() => {
        const el = document.getElementById(id);
        if (el || ++tries > 30) {
          clearInterval(timer);
          el?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        }
      }, 100);
    }, 350);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [location.key, location.hash]);
}

function AnimatedRoutes() {
  const location = useLocation();
  useHashScroll(location);
  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => !window.location.hash && window.scrollTo(0, 0)}>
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
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/theme-preview" element={<ThemePreview />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Navigate to="/contact?type=general" replace />} />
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
        <CommandPalette />
        <Toaster />
      </MotionConfig>
    </BrowserRouter>
  );
}
