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
import { listenForIntent, load } from "./lib/routes.js";
import LoadError from "./components/layout/LoadError.jsx";

const Home = lazy(load("/"));
const Projects = lazy(load("/projects"));
const ProjectDetail = lazy(load("/projects/:slug"));
const Gallery = lazy(load("/gallery"));
const Team = lazy(load("/team"));
const Achievements = lazy(load("/achievements"));
const About = lazy(load("/about"));
const Sponsors = lazy(load("/sponsors"));
const News = lazy(load("/news"));
const FAQ = lazy(load("/faq"));
const Contact = lazy(load("/contact"));
const Blog = lazy(load("/blog"));
const BlogPost = lazy(load("/blog/:slug"));
// Design review only: palette switcher over the full proposed homepage (noindex, not linked)
const ThemePreview = lazy(load("/theme-preview"));
const Alumni = lazy(load("/alumni"));
const AlumniShare = lazy(load("/alumni/share"));
const NotFound = lazy(load("*"));

function RouteFallback() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center" role="status" aria-live="polite">
      <span className="label loader-delayed">Loading</span>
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
        <LoadError>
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
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/alumni/share" element={<AlumniShare />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Navigate to="/contact?type=general" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        </LoadError>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(listenForIntent, []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.7 }}>
        <a
          href="#main"
          className="fixed left-4 top-3 z-70 -translate-y-24 rounded-[3px] bg-brass px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-hangardeep transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1} className="min-h-dvh outline-hidden">
          <AnimatedRoutes />
        </main>
        <Footer />
        <CommandPalette />
        <Toaster />
      </MotionConfig>
    </BrowserRouter>
  );
}
