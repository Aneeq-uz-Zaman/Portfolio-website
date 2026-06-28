import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: 3, originX: 0, scaleX,
        background: 'linear-gradient(to right,#2ed3b7,#ff8a3d)',
        zIndex: 9997,
        boxShadow: '0 0 10px rgba(46,211,183,0.55)',
      }}
    />
  );
}
