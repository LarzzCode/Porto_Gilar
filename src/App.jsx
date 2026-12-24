import { lazy, Suspense, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Certificates from "./components/Certificates";
import ContactV2 from "./components/ContactV2";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import CommandPalette from "./components/CommandPalette";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { usePageMeta } from "./hooks/usePageMeta";

const Archive = lazy(() => import("./components/Archive"));
const ProjectDetail = lazy(() => import("./components/ProjectDetail"));
const Resume = lazy(() => import("./components/Resume"));
const NotFound = lazy(() => import("./components/NotFound"));

const PRELOADER_KEY = "porto-preloader-seen";

const shouldShowInitialPreloader = () => {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return false;
  try {
    return window.sessionStorage.getItem(PRELOADER_KEY) !== "1";
  } catch {
    return false;
  }
};

const RouteFallback = () => {
  const { isId } = useLanguage();
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-[#050505] text-slate-300 text-sm font-mono"
    >
      {isId ? "Memuat halaman..." : "Loading page..."}
    </div>
  );
};

const SectionJumpHandler = () => {
  const location = useLocation();

  useEffect(() => {
    const hashTarget = location.hash ? location.hash.slice(1) : null;
    const target = location.state?.scrollTo || (location.pathname === "/" ? hashTarget : null);
    if (location.pathname !== "/" || !target) return undefined;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }, 180);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.state, location.hash]);

  return null;
};

const Home = ({ showScrollBtn, scrollToTop }) => {
  const { isId } = useLanguage();

  usePageMeta({
    title: "Gilar Wahiditya | Web Developer & Information Systems",
    description: isId
      ? "Portfolio Gilar Wahiditya, mahasiswa Sistem Informasi yang membangun website, dashboard, dan produk digital praktis untuk kebutuhan workflow nyata."
      : "Portfolio of Gilar Wahiditya, an Information Systems student building practical websites, dashboards, and digital products with modern web technologies.",
    path: "/",
  });

  return (
    <div className="pb-[calc(env(safe-area-inset-bottom)+6rem)] xl:pb-0">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Services />
        <Certificates />
        <ContactV2 />
      </main>

      <Footer />

      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            className="print:hidden fixed bottom-[calc(env(safe-area-inset-bottom)+6.75rem)] right-4 sm:right-6 xl:bottom-8 xl:right-8 z-40 xl:z-50 p-3.5 rounded-full bg-[#151515]/95 border border-white/20 text-white shadow-xl hover:bg-indigo-600 hover:border-indigo-500 active:scale-95 transition-all duration-200 group"
            aria-label={isId ? "Kembali ke atas" : "Scroll to top"}
          >
            <ArrowUp
              size={20}
              aria-hidden="true"
              className="group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

const AnimatedRoutes = ({ showScrollBtn, scrollToTop }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="min-h-screen print:min-h-0"
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route
              path="/"
              element={<Home showScrollBtn={showScrollBtn} scrollToTop={scrollToTop} />}
            />
            <Route path="/archive" element={<Archive />} />
            <Route path="/projects" element={<Navigate to="/archive" replace />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

function AppContent() {
  const { isId } = useLanguage();
  const [loading, setLoading] = useState(shouldShowInitialPreloader);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    if (!loading) return undefined;
    const timer = window.setTimeout(() => {
      setLoading(false);
      try {
        window.sessionStorage.setItem(PRELOADER_KEY, "1");
      } catch {
        // Ignore storage errors in privacy modes.
      }
    }, 320);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    const handleScroll = () => {
      const distanceToBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setShowScrollBtn(window.scrollY > 360 && distanceToBottom > 140);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#050505] min-h-screen text-slate-200 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden print:bg-white print:min-h-0 print:text-slate-900">
        <Router>
          <a
            href="#main-content"
            className="print:hidden sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            {isId ? "Langsung ke konten utama" : "Skip to main content"}
          </a>
          <SectionJumpHandler />
          <CommandPalette />
          <AnimatedRoutes showScrollBtn={showScrollBtn} scrollToTop={scrollToTop} />
        </Router>

        <AnimatePresence mode="wait">
          {loading && <Preloader key="preloader" />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
