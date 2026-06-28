import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, User, Briefcase, Zap, Rocket, BookOpen,
  Award, Heart, Mail, X, Code2, Globe,
} from 'lucide-react';

const navItems = [
  { path: '/',                label: 'Home',           Icon: Home      },
  { path: '/about',          label: 'About',          Icon: User      },
  { path: '/experience',     label: 'Experience',     Icon: Briefcase },
  { path: '/skills',         label: 'Skills',         Icon: Zap       },
  { path: '/projects',       label: 'Projects',       Icon: Rocket    },
  { path: '/education',      label: 'Education',      Icon: BookOpen  },
  { path: '/certifications', label: 'Certifications', Icon: Award     },
  { path: '/hobbies',        label: 'Hobbies',        Icon: Heart     },
  { path: '/contact',        label: 'Contact',        Icon: Mail      },
];

const socials = [
  { href: 'https://github.com/Aneeq-uz-Zaman',      Icon: Code2,  label: 'GitHub'   },
  { href: 'https://linkedin.com/in/aneeq-uz-zaman', Icon: Globe,  label: 'LinkedIn' },
  { href: 'mailto:aneeq24dec@gmail.com',            Icon: Mail,   label: 'Email'    },
];

/* ── Mobile full-screen overlay ─────────────────────────────────────────── */
function MobileMenu({ open, onClose, location }) {
  /* Prevent body scroll when menu is open */
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else       document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const itemVars = {
    hidden:  { opacity: 0, x: 40 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.055, duration: 0.4, ease: [0.22, 1, 0.36, 1] } }),
    exit:    (i) => ({ opacity: 0, x: 30, transition: { delay: i * 0.03, duration: 0.25 } }),
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, zIndex: 9988, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          />

          {/* Panel — slides in from right */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 33 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0,
              width: 'min(360px, 92vw)',
              zIndex: 9989,
              display: 'flex', flexDirection: 'column',
              background: 'rgba(6,16,24,0.97)',
              backdropFilter: 'blur(32px)',
              WebkitBackdropFilter: 'blur(32px)',
              borderLeft: '1px solid rgba(46,211,183,0.15)',
              boxShadow: '-20px 0 80px rgba(0,0,0,0.6)',
              overflow: 'hidden',
            }}
          >
            {/* Ambient glow inside panel */}
            <div style={{ position:'absolute', top:'-80px', right:'-80px', width:300, height:300, borderRadius:'50%', background:'rgba(46,211,183,0.07)', filter:'blur(60px)', pointerEvents:'none' }} />
            <div style={{ position:'absolute', bottom:'-60px', left:'-60px', width:260, height:260, borderRadius:'50%', background:'rgba(255,138,61,0.07)', filter:'blur(60px)', pointerEvents:'none' }} />

            {/* Header */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.5rem 1.5rem 1rem' }}>
              <div>
                <p style={{ fontFamily:'Sora,sans-serif', fontSize:'0.7rem', letterSpacing:'0.18em', color:'rgba(157,178,194,0.6)', textTransform:'uppercase', marginBottom:'0.25rem' }}>Portfolio</p>
                <span style={{
                  fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'1.2rem',
                  background:'linear-gradient(105deg,#8cf1de,#ffd2b3)',
                  WebkitBackgroundClip:'text', backgroundClip:'text',
                  WebkitTextFillColor:'transparent', color:'transparent',
                }}>
                  Aneeq Uz Zaman
                </span>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type:'spring', stiffness:400, damping:20 }}
                style={{
                  width:40, height:40, borderRadius:'50%',
                  background:'rgba(255,255,255,0.08)',
                  border:'1px solid rgba(255,255,255,0.15)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'white', cursor:'pointer',
                }}
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Divider */}
            <div style={{ height:1, background:'linear-gradient(to right,transparent,rgba(46,211,183,0.25),transparent)', margin:'0 1.5rem 0.5rem' }} />

            {/* Nav items */}
            <nav style={{ flex:1, overflowY:'auto', padding:'0.5rem 1rem', scrollbarWidth:'none' }}>
              {navItems.map(({ path, label, Icon }, i) => {
                const active = location.pathname === path;
                return (
                  <motion.div
                    key={path}
                    custom={i}
                    variants={itemVars}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <Link
                      to={path}
                      onClick={onClose}
                      style={{ display:'block', textDecoration:'none', marginBottom:'0.35rem' }}
                    >
                      <motion.div
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          display:'flex', alignItems:'center', gap:'0.9rem',
                          padding:'0.85rem 1.1rem',
                          borderRadius:'14px',
                          background: active
                            ? 'linear-gradient(135deg,rgba(46,211,183,0.18),rgba(255,138,61,0.12))'
                            : 'transparent',
                          border: active
                            ? '1px solid rgba(46,211,183,0.3)'
                            : '1px solid transparent',
                          transition: 'background 0.2s, border 0.2s',
                        }}
                        onMouseEnter={e => {
                          if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        }}
                        onMouseLeave={e => {
                          if (!active) e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        {/* Icon container */}
                        <div style={{
                          width:38, height:38, borderRadius:10,
                          background: active
                            ? 'linear-gradient(135deg,rgba(46,211,183,0.3),rgba(255,138,61,0.2))'
                            : 'rgba(255,255,255,0.06)',
                          display:'flex', alignItems:'center', justifyContent:'center',
                          flexShrink:0,
                          border: active ? '1px solid rgba(46,211,183,0.4)' : '1px solid rgba(255,255,255,0.08)',
                        }}>
                          <Icon
                            size={17}
                            color={active ? '#2ed3b7' : 'rgba(157,178,194,0.8)'}
                            strokeWidth={active ? 2.2 : 1.8}
                          />
                        </div>

                        {/* Label */}
                        <span style={{
                          fontFamily:'Space Grotesk,sans-serif',
                          fontWeight: active ? 700 : 500,
                          fontSize:'0.97rem',
                          color: active ? '#e8f1f7' : 'rgba(157,178,194,0.85)',
                          flex:1,
                        }}>
                          {label}
                        </span>

                        {/* Active dot */}
                        {active && (
                          <motion.div
                            layoutId="mobile-active-dot"
                            style={{ width:7, height:7, borderRadius:'50%', background:'#2ed3b7', boxShadow:'0 0 8px rgba(46,211,183,0.8)', flexShrink:0 }}
                          />
                        )}
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Footer */}
            <div style={{ padding:'1rem 1.5rem 1.5rem' }}>
              <div style={{ height:1, background:'rgba(255,255,255,0.07)', marginBottom:'1.1rem' }} />

              {/* Social links */}
              <div style={{ display:'flex', gap:'0.6rem', marginBottom:'0.9rem' }}>
                {socials.map(({ href, Icon: SIcon, label }) => (
                  <motion.a
                    key={href}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    title={label}
                    style={{
                      width:42, height:42, borderRadius:11,
                      background:'rgba(255,255,255,0.06)',
                      border:'1px solid rgba(255,255,255,0.1)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'rgba(157,178,194,0.8)',
                      textDecoration:'none',
                      flexShrink:0,
                    }}
                  >
                    <SIcon size={17} />
                  </motion.a>
                ))}
              </div>

              <p style={{ fontSize:'0.72rem', color:'rgba(157,178,194,0.35)', fontFamily:'Space Grotesk,sans-serif' }}>
                © 2026 Muhammad Aneeq Uz Zaman
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Main Navbar ─────────────────────────────────────────────────────────── */
export default function Navbar() {
  const location  = useLocation();
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`relative transition-all duration-500 ${
              scrolled
                ? 'bg-[#071018]/95 backdrop-blur-xl border border-white/20 shadow-2xl'
                : 'bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg'
            } rounded-full px-6 py-3`}
          >
            <div className="flex justify-between items-center">
              {/* Logo */}
              <motion.div whileHover={{ scale: 1.04 }}>
                <Link
                  to="/"
                  className={`font-bold tracking-tight heading-gradient transition-all duration-300 ${scrolled ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'}`}
                >
                  Aneeq Uz Zaman
                </Link>
              </motion.div>

              {/* Desktop nav */}
              <div className="hidden lg:flex gap-1 items-center">
                {navItems.map(({ path, label }) => {
                  const active = location.pathname === path;
                  return (
                    <motion.div key={path} whileHover={{ y: -1 }}>
                      <Link
                        to={path}
                        className={`relative px-3 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                          active ? 'bg-white text-slate-900' : 'text-gray-300 hover:text-white hover:bg-white/15'
                        }`}
                      >
                        <span className="whitespace-nowrap">{label}</span>
                        {active && (
                          <motion.div
                            layoutId="nav-pill-dot"
                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-6 rounded-full bg-[#2ed3b7]/80"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Hamburger — mobile only */}
              <motion.button
                onClick={() => setOpen(true)}
                whileTap={{ scale: 0.88 }}
                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 transition-colors duration-300"
                aria-label="Open menu"
              >
                <span className="text-sm font-semibold text-gray-200">Menu</span>
                <div className="flex flex-col gap-[5px]">
                  <span className="block h-[2px] w-5 rounded-full bg-white" />
                  <span className="block h-[2px] w-3.5 rounded-full bg-white/70" />
                  <span className="block h-[2px] w-5 rounded-full bg-white" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-screen mobile panel */}
      <MobileMenu open={open} onClose={() => setOpen(false)} location={location} />
    </>
  );
}
