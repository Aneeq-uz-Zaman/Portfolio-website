import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, animate } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp, fadeInLeft, fadeInRight } from '../utils/motionVariants';

function CountUp({ to, suffix = '', decimals = 0, duration = 2 }) {
  const nodeRef = useRef(null);
  const inView  = useInView(nodeRef, { once: true, amount: 0.5 });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const node = nodeRef.current;
    const ctrl = animate(0, to, {
      duration, ease: 'easeOut',
      onUpdate(v) {
        if (node) node.textContent = (decimals > 0 ? v.toFixed(decimals) : Math.round(v)) + suffix;
      },
    });
    return () => ctrl.stop();
  }, [inView, to, duration, suffix, decimals]);

  return <span ref={nodeRef}>0{suffix}</span>;
}

const stats = [
  { to: 3.60, suffix: '', decimals: 2, label: 'CGPA' },
  { to: 20,   suffix: '+',             label: 'Projects Completed' },
  { display: '1.5+',                   label: 'Years Experience' },
  { to: 100,  suffix: '%',             label: 'Commitment' },
];

const techs = [
  'Python', 'Data Science', 'Data Scraping', 'Web Automation',
  'MERN STACK Development', 'C/C++', 'Desktop Automation',
];

export default function AboutPage() {
  const profileImage = '/WhatsApp Image 2026-04-09 at 8.15.30 PM.jpeg';

  return (
    <div className="section-shell">
      <div className="max-w-6xl mx-auto text-center relative z-10">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-black mb-8 heading-gradient"
        >
          About Me
        </motion.h1>

        {/* Bio card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card p-6 md:p-8 mb-8 text-left max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-4 md:gap-5 items-center">
            <div>
              <motion.p
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-lg md:text-2xl leading-relaxed text-gray-200 mb-6 font-light"
              >
                I am a <span className="text-accent-1 font-semibold">BS Data Science student</span> at PUCIT with practical experience in
                <span className="text-accent-2 font-semibold"> Python automation, web scraping, and product-focused web development</span>.
              </motion.p>

              <motion.p
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-base md:text-xl leading-relaxed text-gray-300"
              >
                My work combines fast execution and long-term maintainability, so each build is useful today and easy to scale tomorrow.
              </motion.p>
            </div>

            {/* Profile image — tilts & floats on hover */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05, rotate: 2, y: -6 }}
              className="mx-auto md:mx-0 md:justify-self-end w-44 sm:w-52 md:w-56 aspect-[4/5] rounded-[1.5rem] p-[2px] bg-gradient-to-br from-[#8cf1de] via-[#dfffea] to-[#ffcfaa] shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
            >
              <div className="w-full h-full rounded-[1.35rem] overflow-hidden border border-white/25 bg-[#081722]">
                <img
                  src={profileImage}
                  alt="Muhammad Aneeq Uz Zaman"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card p-6 md:p-8 mb-12"
        >
          <h2 className="text-xl md:text-3xl font-semibold heading-gradient italic">
            "Build useful systems. Keep them elegant. Keep them fast."
          </h2>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10 mb-14"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -7, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="glass-card p-5 md:p-7"
            >
              <div className="text-2xl md:text-3xl font-bold heading-gradient mb-2">
                {stat.display ?? <CountUp to={stat.to} suffix={stat.suffix} decimals={stat.decimals || 0} />}
              </div>
              <div className="text-gray-300 text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Tech pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-4xl font-bold mb-8 heading-gradient">Core Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {techs.map((skill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, scale: 1.08 }}
                className="px-5 py-3 glass-card text-sm md:text-base font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Collaborate CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mt-16"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 heading-gradient">Ready to Collaborate?</h3>
            <p className="text-lg text-gray-300 mb-6">
              Let us turn your idea into a product that ships quickly and scales cleanly.
            </p>
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full font-bold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
