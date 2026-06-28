import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onDone }) {
  const [pct, setPct]   = useState(0);
  const [out, setOut]   = useState(false);

  useEffect(() => {
    let val = 0;
    const id = setInterval(() => {
      val += Math.random() * 18 + 6;
      if (val >= 100) {
        val = 100;
        clearInterval(id);
        setTimeout(() => {
          setOut(true);
          setTimeout(onDone, 650);
        }, 350);
      }
      setPct(Math.min(Math.round(val), 100));
    }, 80);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!out && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg,#061018 0%,#0b1b26 55%,#112838 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Ambient blobs */}
          <div style={{ position:'absolute', top:'-20%', left:'-10%', width:480, height:480, borderRadius:'50%', background:'rgba(46,211,183,0.08)', filter:'blur(80px)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', bottom:'-20%', right:'-10%', width:520, height:520, borderRadius:'50%', background:'rgba(255,138,61,0.08)', filter:'blur(90px)', pointerEvents:'none' }} />

          {/* Grid dot pattern */}
          <div style={{
            position:'absolute', inset:0, pointerEvents:'none', opacity:0.06,
            backgroundImage:'radial-gradient(circle at 1px 1px,rgba(255,255,255,0.5) 1px,transparent 0)',
            backgroundSize:'28px 28px',
          }} />

          {/* Content */}
          <div style={{ position:'relative', textAlign:'center', padding:'0 2rem' }}>
            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              <h1 style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 'clamp(2.2rem, 7vw, 5.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(105deg,#8cf1de,#ffd2b3 60%,#ffe19a)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                lineHeight: 1.1,
                marginBottom: '0.4rem',
              }}>
                Muhammad Aneeq
              </h1>
              <h1 style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 'clamp(1.6rem, 5vw, 3.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(105deg,#ffd2b3,#ffe19a,#8cf1de)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                lineHeight: 1.1,
              }}>
                Uz Zaman
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(0.8rem, 2vw, 1.1rem)',
                color: 'rgba(157,178,194,0.75)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginTop: '1.2rem',
                marginBottom: '3.5rem',
              }}
            >
              Full Stack Developer  ·  Data Science  ·  Automation
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              style={{ width: 'min(320px,80vw)', margin: '0 auto' }}
            >
              {/* Track */}
              <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 9999, overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ ease: 'easeOut', duration: 0.18 }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(to right,#2ed3b7,#ff8a3d)',
                    borderRadius: 9999,
                    boxShadow: '0 0 10px rgba(46,211,183,0.5)',
                  }}
                />
              </div>
              <p style={{
                textAlign: 'center',
                color: 'rgba(157,178,194,0.4)',
                fontSize: '0.7rem',
                marginTop: '0.9rem',
                fontFamily: 'Space Grotesk, sans-serif',
                letterSpacing: '0.18em',
              }}>
                LOADING {pct}%
              </p>
            </motion.div>
          </div>

          {/* Floating rings */}
          {[200, 340, 480].map((size, i) => (
            <motion.div
              key={i}
              animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.04, 1] }}
              transition={{ duration: 8 + i * 4, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                marginLeft: -size / 2, marginTop: -size / 2,
                width: size, height: size,
                borderRadius: '50%',
                border: `1px solid rgba(46,211,183,${0.06 - i * 0.015})`,
                pointerEvents: 'none',
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
