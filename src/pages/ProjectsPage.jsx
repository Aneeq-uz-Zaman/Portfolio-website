import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
    live: 'https://aneeqportfolio.vercel.app',
    repo: 'https://github.com/Aneeq-uz-Zaman/Portfolio-website',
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
    title: 'Notes Vault',
    description: 'Notes app with email-code verification, secure HTTP-only JWT cookies, full CRUD and per-user scoped notes.',
    technologies: ['Next.js', 'MongoDB', 'JWT', 'Vercel'],
    status: 'Completed',
    category: 'Product',
    icon: '📋',
    live: 'https://pasteapp-gold.vercel.app',
    repo: 'https://github.com/Aneeq-uz-Zaman/PASTEAPP',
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
  {
    title: 'Dukaan360 — Multi-Tenant POS',
    description: 'Multi-tenant POS & inventory system for local wholesale/retail shops: products, billing, customers, payments and reports in one dashboard.',
    technologies: ['Next.js 15', 'React 19', 'MongoDB', 'Tailwind'],
    status: 'Completed', category: 'Business App', icon: '🏪',
    live: 'https://dukaan360.vercel.app',
  },
  {
    title: 'Resume Studio — CV Builder SaaS',
    description: 'Resume/CV builder with email-verified auth, drag-and-drop section ordering, auto-save and a real-time preview.',
    technologies: ['Next.js 15', 'TypeScript', 'MongoDB Atlas', 'Auth.js'],
    status: 'Completed', category: 'SaaS', icon: '📄',
    live: 'https://resumifypilot.vercel.app',
  },
  {
    title: 'Tic Tac Toe Platform (SE Project)',
    description: 'Full-stack game platform with accounts, online play, matchmaking, chat, tournaments, leaderboards and an easy/medium/hard AI opponent.',
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Vercel'],
    status: 'In Progress', category: 'Full Stack', icon: '❌',
    live: 'https://se-project-g07.vercel.app',
  },
  {
    title: 'DocPilotAI — RAG Chatbot',
    description: 'Upload PDFs and ask questions about them. Retrieval-Augmented Generation with source transparency, deployed on Hugging Face Spaces.',
    technologies: ['Python', 'RAG', 'Gradio', 'Groq'],
    status: 'Completed', category: 'AI', icon: '🤖',
    live: 'https://huggingface.co/spaces/ANEEQ-UZ-ZAMAN/DocPilotAI',
    repo: 'https://github.com/Aneeq-uz-Zaman/DocPilotAI',
  },
  {
    title: 'LifePilotAI — Study & Freelance Assistant',
    description: 'Chatbot with Student, Freelancer and Motivation modes giving step-by-step guidance, powered by Llama 3 via Groq.',
    technologies: ['Python', 'Gradio', 'Groq', 'Llama 3'],
    status: 'Completed', category: 'AI', icon: '🧭',
    repo: 'https://github.com/Aneeq-uz-Zaman/LifePilotAI',
  },
  {
    title: 'Maze Path Finder',
    description: 'Interactive visualiser for graph theory and recursion: build mazes and watch DFS explore and backtrack to find a path.',
    technologies: ['JavaScript', 'HTML/CSS', 'DFS', 'Graph Theory'],
    status: 'Completed', category: 'Algorithms', icon: '🧩',
    live: 'https://maze-problem-blond.vercel.app',
    repo: 'https://github.com/Aneeq-uz-Zaman/path-finder',
  },
  {
    title: 'Traffic Accident Severity Predictor',
    description: 'Decision Tree model predicting crash severity from weather, lighting, road and time data, with a Streamlit app and visual insights.',
    technologies: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas'],
    status: 'Completed', category: 'Data Science', icon: '🚦',
    repo: 'https://github.com/Aneeq-uz-Zaman/traffic_accidents_analysis',
  },
  {
    title: 'Smart City Traffic Safety Analytics',
    description: 'Exploratory data analysis of city traffic safety data to surface patterns behind accidents.',
    technologies: ['Python', 'Jupyter', 'Pandas', 'Matplotlib'],
    status: 'Completed', category: 'Data Science', icon: '🏙️',
    repo: 'https://github.com/Aneeq-uz-Zaman/SMART-CITY-TRAFFIC-SAFETY-ANALYTICS',
  },
  {
    title: 'Custom UNIX Shell in C',
    description: 'A command-line interpreter built from scratch in C for the Operating Systems course, with a Makefile-driven build.',
    technologies: ['C', 'Linux', 'Processes', 'Make'],
    status: 'Completed', category: 'Systems', icon: '🐚',
    repo: 'https://github.com/Aneeq-uz-Zaman/BSDSF24A033-OS-A03',
  },
  {
    title: 'Gaming Hub',
    description: 'Multi-page gaming platform with reviews, blogs, login/signup, contact page and an online games section.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed', category: 'Frontend', icon: '🕹️',
    repo: 'https://github.com/Aneeq-uz-Zaman/Gaming-Hub',
  },
  {
    title: 'Fiverr Auto-Reload Bot',
    description: 'GUI bot that refreshes the Fiverr page at random 2–15 minute intervals to keep a seller account active.',
    technologies: ['Python', 'GUI', 'Automation'],
    status: 'Completed', category: 'Automation', icon: '🔄',
    repo: 'https://github.com/Aneeq-uz-Zaman/Fiver-auto-reload',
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
  const [filter, setFilter] = useState('All');
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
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
            Automation, full-stack products, AI chatbots, data science and systems programming
          </p>
        </motion.div>

        {/* Filter chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`relative px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                filter === c ? 'text-slate-900 border-transparent' : 'text-gray-300 border-white/20 hover:border-white/40'
              }`}
            >
              {filter === c && (
                <motion.span layoutId="filterPill" className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          style={{ perspective: '1200px' }}
        >
          <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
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
                {(project.live || project.repo) ? (
                  <div className="flex flex-wrap gap-3">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900">
                        Live Demo ↗
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">Built with a focus on reliability, speed, and maintainability.</p>
                )}
              </TiltCard>
            </motion.div>
          ))}
          </AnimatePresence>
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
