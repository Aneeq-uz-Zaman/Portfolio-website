import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, animate } from 'framer-motion';
import GitHubLive from '../components/GitHubLive';
import { staggerContainer, cardVariant, fadeInUp } from '../utils/motionVariants';

/* ── Typewriter ───────────────────────────────────────────────────────────── */
const roles = [
  'Full Stack Developer',
  'Python Automation Engineer',
  'Data Science Student',
  'MERN Stack Builder',
  'Problem Solver',
];

function Typewriter() {
  const [idx, setIdx]         = useState(0);
  const [text, setText]       = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = roles[idx];

    if (!deleting && text === target) {
      const t = setTimeout(() => setDeleting(true), 2600);
      return () => clearTimeout(t);
    }
    if (deleting && text === '') {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
      return;
    }
    const t = setTimeout(() => {
      setText(deleting ? target.slice(0, text.length - 1) : target.slice(0, text.length + 1));
    }, deleting ? 38 : 72);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:3 }}>
      <span className="text-accent-1 font-bold">{text}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.75, repeat: Infinity }}
        style={{ display:'inline-block', width:2, height:'1em', background:'#2ed3b7', borderRadius:2, verticalAlign:'text-bottom' }}
      />
    </span>
  );
}

/* ── Animated counter ─────────────────────────────────────────────────────── */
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

/* ── Animated skill bar ───────────────────────────────────────────────────── */
function SkillBar({ skill, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="text-left">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-white">{skill.name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 + index * 0.1 }}
          className="text-sm text-gray-300"
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-2 rounded-full"
          style={{ background: 'linear-gradient(to right, #2ed3b7, #ff8a3d)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.6, delay: 0.2 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

/* ── Gradient-preserving word-reveal title ───────────────────────────────── */
const gradStyle = {
  background: 'linear-gradient(105deg, #8cf1de, #ffd2b3 60%, #ffe19a)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  display: 'inline-block',
};

function AnimatedTitle() {
  const words = ['Muhammad', 'Aneeq', 'Uz', 'Zaman'];
  return (
    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight">
      {words.map((word, i) => (
        <span key={word} style={{ display:'inline-block', overflow:'hidden', verticalAlign:'bottom', marginRight:'0.3em' }}>
          <motion.span
            style={gradStyle}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.1 + i * 0.13, ease: [0.22, 0, 0, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/* ── Infinite tech marquee (pure CSS, GPU transform) ─────────────────────── */
const techStack = ['Python', 'React', 'Node.js', 'MongoDB', 'Express', 'Next.js', 'Pandas', 'Selenium', 'Tailwind', 'Three.js', 'SQL', 'Git'];

function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="marquee-mask overflow-hidden mb-14 py-3 border-y border-white/10">
      <div className="marquee-track flex gap-4 w-max">
        {items.map((t, i) => (
          <span key={i} className="px-5 py-2 rounded-full text-sm font-semibold text-gray-200 border border-white/15 bg-white/5 whitespace-nowrap">
            <span className="text-accent-2 mr-2">✦</span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Page data ────────────────────────────────────────────────────────────── */
const stats = [
  { to: 20,   suffix: '+',  label: 'Projects Completed' },
  { to: 3.54, suffix: '',   decimals: 2, label: 'Current CGPA' },
  { to: 100,  suffix: '%',  label: 'Delivery Commitment' },
  { display: '24/7',        label: 'Problem Solving Mode' },
];

const featuredSkills = [
  { name: 'Python Automation', level: 93 },
  { name: 'MERN Development',  level: 88 },
  { name: 'Data Science',      level: 84 },
  { name: 'Web Scraping',      level: 91 },
];

const quickLinks = [
  { to: '/about',      label: 'About'      },
  { to: '/experience', label: 'Experience' },
  { to: '/skills',     label: 'Skills'     },
  { to: '/education',  label: 'Education'  },
];

/* ── Component ────────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="section-shell flex items-center text-center">
      <div className="relative z-10 max-w-7xl mx-auto w-full">

        {/* ── Hero ── */}
        <div className="mb-14">
          <AnimatedTitle />

          {/* Typewriter subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-lg sm:text-xl md:text-2xl font-semibold text-gray-200"
          >
            Data Science Student · <Typewriter /> · Automation Builder
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base md:text-lg max-w-3xl mx-auto text-gray-300"
          >
            I design practical digital products that combine robust engineering with data-driven thinking.
            From dashboards to automation pipelines, I build systems that move work faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            {['Available for Freelance', 'Full Stack + Python Workflow', 'Fast Delivery Mindset'].map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.07, borderColor: 'rgba(46,211,183,0.7)' }}
                className="px-4 py-2 text-sm font-semibold rounded-full border border-white/20 bg-white/5 text-gray-200 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-12 flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width:20, height:32, borderRadius:10, border:'2px solid rgba(255,255,255,0.2)', display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'4px 0' }}
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width:4, height:8, borderRadius:9999, background:'#2ed3b7' }}
              />
            </motion.div>
          </motion.div>
        </div>

        <TechMarquee />

        {/* ── Stats ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-14"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -7, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="glass-card p-5 md:p-6"
            >
              <div className="text-2xl md:text-3xl font-bold heading-gradient mb-1">
                {stat.display ?? <CountUp to={stat.to} suffix={stat.suffix} decimals={stat.decimals || 0} />}
              </div>
              <div className="text-xs md:text-sm text-gray-300 tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Core Expertise ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card p-6 md:p-8 mb-14"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-7 heading-gradient">Core Expertise</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredSkills.map((skill, i) => <SkillBar key={i} skill={skill} index={i} />)}
          </div>
        </motion.div>

        <GitHubLive />

        {/* ── CTA Buttons ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          {[
            { el: Link, to: '/contact', cls: 'px-8 py-3 rounded-full font-bold bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900', label: 'Start a Conversation' },
            { el: Link, to: '/projects', cls: 'px-8 py-3 rounded-full font-bold border border-white/25 text-white hover:bg-white/10 transition-colors duration-300', label: 'Explore Projects' },
          ].map(({ el: El, to, cls, label }) => (
            <motion.div key={label} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
              <El to={to} className={`${cls} block`}>{label}</El>
            </motion.div>
          ))}
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3 rounded-full font-bold border border-accent-2/40 text-accent-2 hover:bg-accent-2/20 transition-colors duration-300 block">
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* ── Quick Links ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {quickLinks.map((link, i) => (
            <motion.div key={i} variants={cardVariant} whileHover={{ y: -5, scale: 1.03 }}>
              <Link to={link.to} className="glass-card block p-4 md:p-5 text-sm md:text-base font-semibold text-gray-200 hover:text-white transition-colors duration-300">
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
