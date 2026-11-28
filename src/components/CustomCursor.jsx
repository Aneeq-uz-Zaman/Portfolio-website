import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/* Only real mouse/trackpad devices get the custom cursor. Touch devices fire
   emulated mouse events on tap, which used to leave the cursor stuck. */
const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function CustomCursor() {
  const [enabled, setEnabled]   = useState(false);
  const [visible, setVisible]   = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  const dotX = useSpring(mx, { damping: 40, stiffness: 1400, restDelta: 0.01 });
  const dotY = useSpring(my, { damping: 40, stiffness: 1400, restDelta: 0.01 });
  const ringX = useSpring(mx, { damping: 32, stiffness: 400, restDelta: 0.01 });
  const ringY = useSpring(my, { damping: 32, stiffness: 400, restDelta: 0.01 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('has-custom-cursor', enabled);
    if (!enabled) { setVisible(false); return; }

    const isMouse = (e) => e.pointerType === 'mouse';
    const sel = 'a, button, [data-hover]';

    const onMove = (e) => {
      if (!isMouse(e)) return;
      mx.set(e.clientX); my.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e) => { if (isMouse(e) && e.target.closest?.(sel)) setHovering(true); };
    const onOut  = (e) => { if (isMouse(e) && e.target.closest?.(sel)) setHovering(false); };
    const onDown = (e) => { if (isMouse(e)) setClicking(true); };
    const onUp   = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mx, my]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0,
          x: dotX, y: dotY,
          translateX: '-50%', translateY: '-50%',
          zIndex: 9999, pointerEvents: 'none',
          mixBlendMode: 'difference', willChange: 'transform',
        }}
      >
        <motion.div
          animate={{ scale: clicking ? 0.5 : hovering ? 2.4 : 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 500 }}
          style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'white' }}
        />
      </motion.div>

      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0,
          x: ringX, y: ringY,
          translateX: '-50%', translateY: '-50%',
          zIndex: 9998, pointerEvents: 'none', willChange: 'transform',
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
