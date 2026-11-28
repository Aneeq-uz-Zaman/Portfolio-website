import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp } from '../utils/motionVariants';

const experiences = [
  {
    title: 'Python Developer – Web Scraping & Automation',
    company: 'Fiverr',
    period: 'Aug 2023 – Nov 2024',
    icon: '🛠️',
    achievements: [
      'Automated data scraping with Selenium & Python',
      'Extracted real estate data, company listings, reviews',
      'Generated Excel/CSV reports automatically',
      'Delivered 20+ successful projects with 100% client satisfaction',
    ],
    technologies: ['Python', 'Selenium', 'Pandas', 'BeautifulSoup', 'Excel/CSV'],
  },
  {
    title: 'Full-Stack & AI Product Builder',
    company: 'Independent / Open Source',
    period: '2025 – Present',
    icon: '🚀',
    achievements: [
      'Built and deployed Dukaan360, a multi-tenant POS & inventory SaaS for local shops',
      'Shipped Resume Studio, a CV-builder SaaS with email-verified auth and auto-save',
      'Created DocPilotAI, a RAG chatbot over PDFs, live on Hugging Face Spaces',
      'Built LifePilotAI, a Llama 3 powered study and freelancing assistant',
    ],
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Python', 'Groq', 'Gradio'],
  },
  {
    title: 'Software Engineering Team Project',
    company: 'PUCIT, University of the Punjab',
    period: 'Fall 2026',
    icon: '👥',
    achievements: [
      'Group 07 full-stack Tic Tac Toe platform: accounts, matchmaking, chat, tournaments, leaderboards',
      'Game AI opponent with easy, medium and hard difficulty levels',
      'Production and staging environments on Vercel with team workflow',
    ],
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Vercel', 'Agile'],
  },
  {
    title: 'Systems Programming Coursework',
    company: 'PUCIT, University of the Punjab',
    period: '2025 – 2026',
    icon: '🐧',
    achievements: [
      'Wrote a custom UNIX shell in C from scratch',
      'Re-engineered the ls utility to learn file systems and process control',
      'Low-level work in C and x86 Assembly (COAL)',
    ],
    technologies: ['C', 'Linux', 'Make', 'Assembly'],
  },
];

export default function ExperiencePage() {
  return (
    <div className="section-shell">
      <div className="max-w-6xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">Experience</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Building real-world solutions through hands-on development and automation projects
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-8"
        >
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="glass-card p-8 md:p-12 group"
            >
              <div className="flex flex-col md:flex-row items-start gap-8">
                <motion.div
                  whileHover={{ rotate: [0, -15, 15, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="text-6xl md:text-8xl cursor-default"
                >
                  {exp.icon}
                </motion.div>

                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">{exp.title}</h3>
                    <div className="text-xl md:text-2xl font-semibold heading-gradient mb-2">{exp.company}</div>
                    <div className="text-lg text-gray-400 font-medium">{exp.period}</div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xl font-semibold text-accent-1 mb-4">Key Achievements</h4>
                    <ul className="space-y-3">
                      {exp.achievements.map((a, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.1, duration: 0.5 }}
                          className="flex items-start gap-3 text-gray-300 text-lg"
                        >
                          <span className="text-accent-2 text-xl mt-1">🚀</span>
                          <span>{a}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-accent-2 mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-3">
                      {exp.technologies.map((tech, j) => (
                        <motion.span
                          key={j}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.07, duration: 0.4 }}
                          whileHover={{ scale: 1.08, y: -2 }}
                          className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center mt-16"
        >
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="inline-block">
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-bold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900"
            >
              View Full Resume
            </a>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
