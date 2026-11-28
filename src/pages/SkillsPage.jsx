import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { staggerContainer, cardVariant } from '../utils/motionVariants';

const skillCategories = [
  {
    title: 'Programming Languages', icon: '💻',
    skills: [
      { name: 'Python',     level: 95, description: 'Advanced automation & data science' },
      { name: 'JavaScript', level: 85, description: 'Frontend & backend development' },
      { name: 'TypeScript', level: 75, description: 'Typed full-stack apps with Next.js' },
      { name: 'C / C++',    level: 78, description: 'Systems programming, DSA & OOP' },
      { name: 'SQL',        level: 80, description: 'Database management & queries' },
    ],
  },
  {
    title: 'Libraries & Frameworks', icon: '🛠️',
    skills: [
      { name: 'React.js',   level: 90, description: 'Modern UI development' },
      { name: 'Pandas',     level: 95, description: 'Data manipulation & analysis' },
      { name: 'NumPy',      level: 90, description: 'Numerical computing' },
      { name: 'Selenium',   level: 95, description: 'Web automation & scraping' },
      { name: 'PyAutoGUI',  level: 80, description: 'Desktop automation' },
      { name: 'Next.js',    level: 85, description: 'App Router, API routes, Vercel deploys' },
      { name: 'MongoDB',    level: 82, description: 'Schema design, Atlas, multi-tenant data' },
      { name: 'Express.js', level: 70, description: 'Node.js web framework' },
    ],
  },
  {
    title: 'AI & Data Science', icon: '🤖',
    skills: [
      { name: 'RAG / LLM Apps',     level: 80, description: 'DocPilotAI, LifePilotAI with Groq & Llama 3' },
      { name: 'Scikit-learn',       level: 78, description: 'Decision-tree models for accident severity' },
      { name: 'Streamlit & Gradio', level: 85, description: 'Interactive ML and chatbot UIs' },
      { name: 'Data Visualization', level: 85, description: 'Matplotlib & exploratory analysis' },
    ],
  },
  {
    title: 'Web Technologies', icon: '🌐',
    skills: [
      { name: 'HTML5',       level: 95, description: 'Semantic markup' },
      { name: 'CSS3',        level: 90, description: 'Modern styling & animations' },
      { name: 'Tailwind CSS',level: 85, description: 'Utility-first CSS framework' },
      { name: 'Node.js',     level: 75, description: 'Server-side JavaScript' },
      { name: 'REST APIs',   level: 80, description: 'API design & integration' },
    ],
  },
  {
    title: 'Tools & Platforms', icon: '⚙️',
    skills: [
      { name: 'Git & GitHub',     level: 90, description: 'Version control & collaboration' },
      { name: 'VS Code',          level: 95, description: 'Development environment' },
      { name: 'Jupyter Notebooks',level: 90, description: 'Data science workflow' },
      { name: 'AWS',              level: 65, description: 'Cloud computing basics' },
    ],
  },
  {
    title: 'Soft Skills', icon: '🧠',
    skills: [
      { name: 'Problem Solving',   level: 95, description: 'Analytical thinking & debugging' },
      { name: 'Communication',     level: 90, description: 'Technical & client communication' },
      { name: 'Team Collaboration',level: 85, description: 'Agile & remote work' },
      { name: 'Project Management',level: 80, description: 'Planning & execution' },
      { name: 'Learning Agility',  level: 95, description: 'Adapting to new technologies' },
    ],
  },
];

function getBarGradient(level) {
  if (level >= 90) return 'linear-gradient(to right, #00d4ff, #ff0080)';
  if (level >= 80) return 'linear-gradient(to right, #2ed3b7, #00d4ff)';
  if (level >= 70) return 'linear-gradient(to right, #60a5fa, #c084fc)';
  return 'linear-gradient(to right, #c084fc, #9ca3af)';
}

/* ── Animated bar that fills when it enters view ── */
function AnimatedBar({ skill, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className="group/skill">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-lg text-gray-200">{skill.name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 + index * 0.08 }}
          className="text-sm font-mono text-accent-1"
        >
          {skill.level}%
        </motion.span>
      </div>

      <div className="w-full bg-black/20 rounded-full h-3 relative overflow-hidden border border-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.5, delay: 0.15 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: getBarGradient(skill.level) }}
          className="h-full rounded-full"
        />
        {/* Shimmer on bar */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={inView ? { x: '200%', opacity: [0, 0.6, 0] } : {}}
          transition={{ duration: 1.8, delay: 0.8 + index * 0.1, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: 0, left: 0, width: '40%', height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
            pointerEvents: 'none',
          }}
        />
      </div>

      <p className="text-sm text-gray-400 mt-2 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300">
        {skill.description}
      </p>
    </div>
  );
}

export default function SkillsPage() {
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
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">Skills & Expertise</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive toolkit for modern development and data science
          </p>
        </motion.div>

        {/* Categories grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={ci}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="glass-card p-8 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <motion.span
                  whileHover={{ rotate: [0, -15, 15, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl cursor-default"
                >
                  {cat.icon}
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-bold heading-gradient">{cat.title}</h3>
              </div>

              <div className="space-y-6">
                {cat.skills.map((skill, si) => (
                  <AnimatedBar key={si} skill={skill} index={si} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
