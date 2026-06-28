import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible]   = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  /* Raw position — updated directly on every mousemove */
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  /* Dot tracks cursor with no lag (very high stiffness) */
  const dotX = useSpring(mx, { damping: 40, stiffness: 1400, restDelta: 0.001 });
  const dotY = useSpring(my, { damping: 40, stiffness: 1400, restDelta: 0.001 });

  /* Ring has a gentle but not excessive lag */
  const ringX = useSpring(mx, { damping: 32, stiffness: 400, restDelta: 0.001 });
  const ringY = useSpring(my, { damping: 32, stiffness: 400, restDelta: 0.001 });

  useEffect(() => {
    const onMove = (e) => { mx.set(e.clientX); my.set(e.clientY); setVisible(true); };
    const onOver = (e) => { if (e.target.closest('a, button, [data-hover]')) setHovering(true);  };
    const onOut  = (e) => { if (e.target.closest('a, button, [data-hover]')) setHovering(false); };
    const onDown = () => setClicking(true);
    const onUp   = () => setClicking(false);

    window.addEventListener('mousemove',  onMove);
    document.addEventListener('mouseover',  onOver);
    document.addEventListener('mouseout',   onOut);
    window.addEventListener('mousedown',  onDown);
    window.addEventListener('mouseup',    onUp);

    return () => {
      window.removeEventListener('mousemove',  onMove);
      document.removeEventListener('mouseover',  onOver);
      document.removeEventListener('mouseout',   onOut);
      window.removeEventListener('mousedown',  onDown);
      window.removeEventListener('mouseup',    onUp);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Inner dot — near-instant, mix-blend-difference inverts color under it */}
      <motion.div
        style={{
          position: 'fixed',
          x: dotX, y: dotY,
          translateX: '-50%', translateY: '-50%',
          zIndex: 9999, pointerEvents: 'none',
          mixBlendMode: 'difference',
        }}
      >
        <motion.div
          animate={{ scale: clicking ? 0.5 : hovering ? 2.4 : 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 500 }}
          style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'white' }}
        />
      </motion.div>

      {/* Outer ring — slight lag for style */}
      <motion.div
        style={{
          position: 'fixed',
          x: ringX, y: ringY,
          translateX: '-50%', translateY: '-50%',
          zIndex: 9998, pointerEvents: 'none',
        }}
      >
        <motion.div
          animate={{
            scale:   clicking ? 0.75 : hovering ? 2.0 : 1,
            opacity: hovering ? 0.75 : 0.45,
          }}
          transition={{ type: 'spring', damping: 28, stiffness: 220 }}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            border: '1.5px solid rgba(46,211,183,0.9)',
            boxShadow: '0 0 12px rgba(46,211,183,0.4)',
          }}
        />
      </motion.div>
    </>
  );
}
