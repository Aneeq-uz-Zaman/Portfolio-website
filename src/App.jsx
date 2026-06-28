import React, { useRef, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExperiencePage from './pages/ExperiencePage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import EducationPage from './pages/EducationPage';
import CertificationsPage from './pages/CertificationsPage';
import HobbiesPage from './pages/HobbiesPage';
import ContactPage from './pages/ContactPage';

/* ── Mouse spotlight — zero React re-renders via direct DOM ──────────────── */
function SpotlightEffect() {
  const divRef = useRef(null);
  useEffect(() => {
    const el = divRef.current;
    if (!el) return;
    const fn = (e) => {
      el.style.background = `radial-gradient(620px at ${e.clientX}px ${e.clientY}px,rgba(46,211,183,0.038),transparent 80%)`;
    };
    window.addEventListener('mousemove', fn, { passive: true });
    return () => window.removeEventListener('mousemove', fn);
  }, []);
  return (
    <div
      ref={divRef}
      style={{ position:'fixed', inset:0, zIndex:1, pointerEvents:'none', transition:'background 0.12s' }}
    />
  );
}

const pageAnim = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -14, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={pageAnim.initial} animate={pageAnim.animate} exit={pageAnim.exit}>
        <Routes location={location}>
          <Route path="/"               element={<HomePage />} />
          <Route path="/about"          element={<AboutPage />} />
          <Route path="/experience"     element={<ExperiencePage />} />
          <Route path="/skills"         element={<SkillsPage />} />
          <Route path="/projects"       element={<ProjectsPage />} />
          <Route path="/education"      element={<EducationPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/hobbies"        element={<HobbiesPage />} />
          <Route path="/contact"        element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  /* Show loading screen only once per session */
  const [ready, setReady] = useState(() => sessionStorage.getItem('visited') === 'true');

  const handleLoadingDone = () => {
    sessionStorage.setItem('visited', 'true');
    setReady(true);
  };

  return (
    <Router>
      {/* Loading screen — first visit only */}
      {!ready && <LoadingScreen onDone={handleLoadingDone} />}

      <div className="min-h-screen text-white relative overflow-x-hidden app-noise">

        {/* Static gradient layers (z-index: -50) */}
        <div className="fixed inset-0 -z-50 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#061018] via-[#0b1b26] to-[#112838]" />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-accent-1/20 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.32, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-48 -right-44 h-[28rem] w-[28rem] rounded-full bg-accent-2/20 blur-3xl"
          />
        </div>

        {/* 3D particle background */}
        <ThreeBackground />

        {/* Mouse spotlight */}
        <SpotlightEffect />

        {/* Scroll progress bar */}
        <ScrollProgress />

        {/* Custom cursor */}
        <CustomCursor />

        <Navbar />

        <main className="relative z-10">
          <AnimatedRoutes />
        </main>

        <BackToTop />

        <footer className="relative z-10 py-10 px-6 text-center border-t border-white/10 bg-black/20 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto glass-card p-6"
          >
            <p className="text-gray-300 text-base md:text-lg">
              © 2026 Muhammad Aneeq Uz Zaman. Crafted with React, Framer Motion & Three.js.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              {[
                { label: 'Email',    href: 'mailto:aneeq24dec@gmail.com' },
                { label: 'GitHub',   href: 'https://github.com/Aneeq-uz-Zaman' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/aneeq-uz-zaman' },
              ].map((s, i) => (
                <motion.a
                  key={i} href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.07, y: -2 }}
                  className="px-4 py-2 rounded-full border border-white/20 text-sm font-semibold text-gray-200 hover:text-white hover:border-white/40 hover:bg-white/10 transition-colors duration-300"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </footer>
      </div>
    </Router>
  );
}
