import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp, scaleIn } from '../utils/motionVariants';

const hobbies = [
  { title:'Coding & Programming',  icon:'💻', description:'Exploring new frameworks and building personal projects in my free time.',                                            activities:['Open Source Contributions','Personal Projects','Code Challenges','Tech Experiments'] },
  { title:'Gaming',                icon:'🎮', description:'Strategy games and puzzle games that sharpen logical thinking and decision-making.',                                   activities:['Strategy Games','Puzzle Games','Competitive Gaming','Game Development'] },
  { title:'Reading & Learning',    icon:'📚', description:'Constantly reading tech blogs, research papers, and books on data science and AI.',                                    activities:['Tech Blogs','Research Papers','Programming Books','Online Courses'] },
  { title:'Photography',           icon:'📸', description:'Capturing moments and exploring the world through creative compositions.',                                              activities:['Landscape Photography','Street Photography','Photo Editing','Visual Storytelling'] },
  { title:'Fitness & Sports',      icon:'🏃‍♂️', description:'Staying active through various sports and fitness activities for better productivity.',                               activities:['Running','Cricket','Gym Workouts','Outdoor Activities'] },
  { title:'Music & Technology',    icon:'🎵', description:'Exploring the intersection of music and technology, from audio processing to digital creation.',                        activities:['Music Production','Audio Analysis','Playlist Algorithms','Sound Design'] },
];

const values = [
  { v:'Continuous Learning', icon:'🧠' },
  { v:'Innovation',          icon:'💡' },
  { v:'Problem Solving',     icon:'🔧' },
  { v:'Creativity',          icon:'🎨' },
  { v:'Collaboration',       icon:'🤝' },
  { v:'Excellence',          icon:'⭐' },
];

const facts = [
  { emoji:'☕', text:"Can't code without Tea" },
  { emoji:'🌙', text:'Night owl — most productive 10 PM – 4 AM' },
  { emoji:'🎯', text:'Completed 10+ automation projects on Fiverr' },
  { emoji:'🚀', text:'Dream: Contributing to AI/ML research' },
  { emoji:'🎨', text:'Enjoys creating digital art in free time' },
  { emoji:'🏆', text:'Goal: Build a tech startup by 2027' },
];

export default function HobbiesPage() {
  return (
    <div className="section-shell">
      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">Hobbies & Interests</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Beyond coding — exploring creativity, learning, and personal growth
          </p>
        </motion.div>

        {/* Hobby cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {hobbies.map((h, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type:'spring', stiffness:300, damping:26 }}
              className="glass-card p-6 group"
            >
              <motion.div
                whileHover={{ rotate:[0,-15,15,-10,10,0], scale:1.15 }}
                transition={{ duration: 0.5 }}
                className="text-4xl mb-4 cursor-default inline-block"
              >
                {h.icon}
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-1 transition-colors duration-300">
                {h.title}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">{h.description}</p>

              <div>
                <h4 className="text-sm font-semibold text-accent-2 mb-2">Activities:</h4>
                <div className="flex flex-wrap gap-2">
                  {h.activities.map((a, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.06 }}
                      className="px-2 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-gray-300"
                    >
                      {a}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Personal Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center heading-gradient">Personal Values</h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {values.map((item, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.08 }}
                className="glass-card p-4 text-center group"
              >
                <motion.div
                  whileHover={{ rotate:[0,-15,15,-10,10,0] }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl mb-2 cursor-default inline-block"
                >
                  {item.icon}
                </motion.div>
                <div className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors duration-300">{item.v}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card p-8 mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center heading-gradient">Fun Facts About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {facts.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300"
              >
                <span className="text-2xl">{f.emoji}</span>
                <span className="text-gray-300 hover:text-white transition-colors duration-300">{f.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 heading-gradient">Let's Connect!</h3>
            <p className="text-lg text-gray-300 mb-6">
              Always open to discussing technology, sharing ideas, or just having a friendly chat.
            </p>
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-full font-bold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900">
                Get In Touch
              </Link>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
