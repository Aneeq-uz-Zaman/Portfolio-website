import React, { useRef, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CommandPalette from './components/CommandPalette';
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
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0, x = 0, y = 0;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x - 310}px, ${y - 310}px, 0)`;
      el.style.opacity = '1';
    };
    const fn = (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener('pointermove', fn, { passive: true });
    return () => { window.removeEventListener('pointermove', fn); if (raf) cancelAnimationFrame(raf); };
  }, []);
  /* A small GPU-composited layer moved with transform — no full-screen repaints */
  return (
    <div
      ref={divRef}
      style={{
        position:'fixed', top:0, left:0, width:620, height:620, zIndex:1, pointerEvents:'none',
        opacity:0, willChange:'transform',
        background:'radial-gradient(circle closest-side, rgba(46,211,183,0.06), transparent)',
      }}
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
          {/* Radial gradients instead of blur-3xl filters: same look, far cheaper */}
          <motion.div
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full"
            style={{ background: 'radial-gradient(circle closest-side, rgba(46,211,183,0.28), transparent)', willChange: 'opacity' }}
          />
          <motion.div
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-48 -right-44 h-[32rem] w-[32rem] rounded-full"
            style={{ background: 'radial-gradient(circle closest-side, rgba(255,138,61,0.28), transparent)', willChange: 'opacity' }}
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
        <CommandPalette />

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
