import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp, fadeInLeft, fadeInRight } from '../utils/motionVariants';

const subjects = ['Data Structures & Algorithms','Machine Learning','Statistical Analysis','Database Systems','Software Engineering','Data Mining & Warehousing'];
const achievements = ['Strong CGPA 3.60/4.0 in Data Science','Excellent Performance in ICS (83.8%)','Outstanding Matric Results (94.4%)','CS Foundation Since Matric','Consistent Academic Excellence','Currently Pursuing Advanced Data Science'];

const timeline = [
  { year:'2024–2028', title:'BS Data Science', school:'PUCIT (New Campus), Lahore', note:'Current CGPA: 3.60/4.0', badge:'Currently Enrolled', badgeColor:'rgba(34,197,94,0.15)', badgeText:'#4ade80', dotColor:'#2ed3b7', side:'left' },
  { year:'2024',      title:'Intermediate (ICS)',   school:'Punjab College, Lahore',           note:'Score: 1006/1200',       badge:'Completed',          badgeColor:'rgba(96,165,250,0.15)', badgeText:'#60a5fa', dotColor:'#ff0080', side:'right' },
  { year:'2022',      title:'Matriculation (CS)',   school:'Govt. Central Model High School, Lahore', note:'Score: 1038/1100', badge:'Completed',          badgeColor:'rgba(192,132,252,0.15)',badgeText:'#c084fc', dotColor:'#a78bfa', side:'left' },
];

export default function EducationPage() {
  return (
    <div className="section-shell">
      <div className="max-w-6xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">Education</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Building a strong foundation in Data Science and Computer Science
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, scale: 1.005 }}
          className="glass-card p-10 md:p-14 relative overflow-hidden mb-14"
        >
          {/* Decorative blobs */}
          <motion.div
            animate={{ scale:[1,1.3,1], opacity:[0.15,0.28,0.15] }}
            transition={{ duration:5, repeat:Infinity, ease:'easeInOut' }}
            className="absolute top-6 right-6 text-6xl select-none pointer-events-none"
          >🎓</motion.div>
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#00d4ff]/20 to-[#ff0080]/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">BS Data Science</h2>
              <h3 className="text-2xl md:text-3xl font-semibold heading-gradient mb-6">PUCIT (New Campus), Lahore</h3>
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="inline-block bg-white/5 border border-[#00d4ff]/50 px-8 py-4 rounded-lg"
              >
                <span className="text-3xl md:text-4xl font-black heading-gradient">CGPA: 3.60/4.0</span>
              </motion.div>
              <p className="mt-4 text-lg text-gray-300">2024 – 2028 (Currently Enrolled)</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Core Subjects */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                <h4 className="text-2xl font-bold text-accent-1 mb-4">Core Subjects</h4>
                {subjects.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.45 }}
                    className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span className="text-accent-2">📚</span>
                    <span className="text-lg">{s}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Academic Achievements */}
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                <h4 className="text-2xl font-bold text-accent-2 mb-4">Academic Achievements</h4>
                {achievements.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.45 }}
                    className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span className="text-accent-1">🏆</span>
                    <span className="text-lg">{a}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center heading-gradient">Academic Journey</h3>

          <div className="relative">
            {/* Centre line */}
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-white/10" />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center ${item.side === 'left' ? 'justify-start md:justify-center' : 'justify-end md:justify-center'}`}
                >
                  <div className={`md:w-1/2 ${item.side === 'left' ? 'md:pr-10 text-left md:text-right' : 'md:pl-10 text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.03, y: -3 }}
                      className="bg-white/5 border border-white/10 p-6 rounded-2xl shadow-lg hover:border-white/20 transition-colors duration-300"
                    >
                      <p style={{ color: item.dotColor }} className="text-lg font-bold mb-1">{item.year}</p>
                      <p className="text-xl font-semibold text-white mb-1">{item.title}</p>
                      <p className="text-gray-400 mb-2">{item.school}</p>
                      <p style={{ color: item.dotColor }} className="text-sm mb-2">{item.note}</p>
                      <span style={{ background: item.badgeColor, color: item.badgeText }} className="inline-block px-3 py-1 rounded-full text-xs font-medium">
                        {item.badge}
                      </span>
                    </motion.div>
                  </div>

                  {/* Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, type: 'spring', stiffness: 400 }}
                    style={{ background: item.dotColor, boxShadow: `0 0 14px ${item.dotColor}` }}
                    className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-[#071018]"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
