import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp } from '../utils/motionVariants';

const projects = [
  {
    title: 'Real Estate Data Scraper',
    description: 'Automated web scraping tool for real estate listings using Python and Selenium',
    technologies: ['Python', 'Selenium', 'Pandas', 'BeautifulSoup'],
    status: 'Completed',
    category: 'Automation',
    icon: '🕷️',
  },
  {
    title: 'Portfolio Website',
    description: 'Modern, responsive portfolio website built with React, Framer Motion & Three.js',
    technologies: ['React', 'Framer Motion', 'Three.js', 'Tailwind'],
    status: 'Completed',
    category: 'Frontend',
    icon: '🌐',
  },
  {
    title: 'Automated Report Generator',
    description: 'Excel/CSV report generation system with custom formatting and data analysis',
    technologies: ['Python', 'Pandas', 'Excel API', 'Data Processing'],
    status: 'Completed',
    category: 'Data Tooling',
    icon: '📊',
  },
  {
    title: 'App for Software Agency in MERN',
    description: 'Full-stack web application for managing software projects and teams',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    status: 'Completed',
    category: 'Full Stack',
    icon: '🏢',
  },
  {
    title: 'MERN PasteApp',
    description: 'Interactive dashboard for data visualization and analysis',
    technologies: ['React', 'MongoDB', 'Express.js', 'Node.js'],
    status: 'In Progress',
    category: 'Product',
    icon: '📋',
  },
  {
    title: 'POS Management System',
    description: 'Point-of-sale platform for inventory, billing, receipts, and sales tracking.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'Completed',
    category: 'Business App',
    icon: '🛒',
  },
  {
    title: 'Tic-tac-toe Game in C++',
    description: 'A console-based Tic-tac-toe game with OOP principles and clean architecture',
    technologies: ['C++', 'OOP', 'Game Development'],
    status: 'Completed',
    category: 'Systems',
    icon: '🎮',
  },
];

/* ── 3-D tilt card ──────────────────────────────────────────────────────── */
function TiltCard({ children, className }) {
  const ref = useRef(null);
  const [tilt, setTilt]   = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [lifted, setLifted] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r   = el.getBoundingClientRect();
    const x   = e.clientX - r.left;
    const y   = e.clientY - r.top;
    const rx  = ((y - r.height / 2) / (r.height / 2)) * -9;
    const ry  = ((x - r.width  / 2) / (r.width  / 2)) *  9;
    setTilt({ rotateX: rx, rotateY: ry });
    setGlare({ x: (x / r.width) * 100, y: (y / r.height) * 100 });
  };

  const onLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setLifted(false);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setLifted(true)}
      onMouseLeave={onLeave}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, y: lifted ? -8 : 0, scale: lifted ? 1.03 : 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      style={{ transformStyle: 'preserve-3d', transformOrigin: 'center center', position: 'relative' }}
      className={className}
    >
      {/* Glare overlay */}
      <div
        style={{
          position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none', zIndex: 1,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.09) 0%, transparent 65%)`,
          transition: 'background 0.08s',
        }}
      />
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="section-shell">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">My Projects</h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto">
            20+ shipped projects across automation, web apps, data tooling, and business software
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          style={{ perspective: '1200px' }}
        >
          {projects.map((project, i) => (
            <motion.div key={i} variants={cardVariant}>
              <TiltCard className="glass-card p-6 h-full">
                {/* Top row */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase tracking-widest text-accent-1 bg-accent-1/20 px-3 py-1 rounded-full border border-accent-1/40">
                    {project.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    project.status === 'Completed'
                      ? 'bg-accent-1/20 text-accent-1 border border-accent-1/40'
                      : 'bg-accent-2/20 text-accent-2 border border-accent-2/40'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{project.icon}</span>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                {/* Tech badges */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-accent-2 mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, j) => (
                      <span
                        key={j}
                        className="px-2 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-white/10 my-4" />
                <p className="text-sm text-gray-400">Built with a focus on reliability, speed, and maintainability.</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 heading-gradient">Have a Project in Mind?</h3>
            <p className="text-lg text-gray-300 mb-6">
              I'm always excited to work on new challenges and innovative solutions.
            </p>
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-bold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900"
              >
                Let's Collaborate
              </Link>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
