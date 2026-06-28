import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, cardVariant, fadeInUp, fadeInLeft, fadeInRight } from '../utils/motionVariants';

const contactMethods = [
  { icon: '📧', label: 'Email',    value: 'aneeq24dec@gmail.com',           href: 'mailto:aneeq24dec@gmail.com',                description: 'Best for detailed discussions' },
  { icon: '📞', label: 'Phone',    value: '+92 3294865587',                  href: 'tel:+923294865587',                          description: 'Quick calls welcome' },
  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/aneeq-uz-zaman',  href: 'https://linkedin.com/in/aneeq-uz-zaman',     description: 'Professional networking' },
  { icon: '💻', label: 'GitHub',   value: 'github.com/Aneeq-uz-Zaman',       href: 'https://github.com/Aneeq-uz-Zaman',          description: 'Check out my code' },
];

const inputCls = 'w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-[#2ed3b7] focus:outline-none focus:ring-2 focus:ring-[#2ed3b7]/20 transition-all duration-300';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res  = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      const ct   = res.headers.get('content-type') || '';
      const data = ct.includes('application/json') ? await res.json() : { error: (await res.text()).slice(0, 180) };

      if (!res.ok) throw new Error(data.error || `Failed (${res.status})`);

      setStatus({ type: 'success', message: 'Message sent! I will get back to you soon.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Unable to send right now. Try emailing directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <h1 className="text-4xl md:text-6xl font-black mb-6 heading-gradient">Get In Touch</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Let's collaborate and build something amazing together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Form card */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="glass-card p-8 md:p-12"
          >
            <h2 className="text-3xl font-bold mb-8 heading-gradient">Send a Message</h2>

            <form onSubmit={onSubmit} className="space-y-6">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {[
                  { label: 'Name *',  name: 'name',  type: 'text',  placeholder: 'Your full name' },
                  { label: 'Email *', name: 'email', type: 'email', placeholder: 'Your email address' },
                ].map((f) => (
                  <motion.div key={f.name} variants={cardVariant}>
                    <label className="block text-accent-1 font-medium mb-2">{f.label}</label>
                    <input type={f.type} name={f.name} value={formData[f.name]} onChange={onChange} required placeholder={f.placeholder} className={inputCls} />
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label className="block text-accent-1 font-medium mb-2">Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={onChange} placeholder="What's this about?" className={inputCls} />
              </motion.div>

              <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label className="block text-accent-1 font-medium mb-2">Message *</label>
                <textarea name="message" value={formData.message} onChange={onChange} required rows="5" placeholder="Your message here..." className={inputCls} />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#2ed3b7] to-[#ff8a3d] text-slate-900 font-bold py-3 px-6 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                >
                  <motion.span
                    key={isSubmitting ? 'sending' : 'send'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    {isSubmitting ? 'Sending…' : 'Send Message →'}
                  </motion.span>
                </button>
              </motion.div>

              <AnimatePresence>
                {status.message && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`text-sm font-medium ${status.type === 'success' ? 'text-green-400' : 'text-red-400'}`}
                  >
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Contact method cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-6"
          >
            {contactMethods.map((m, i) => (
              <motion.a
                key={i}
                variants={cardVariant}
                href={m.href}
                target={m.href.startsWith('http') ? '_blank' : undefined}
                rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex items-center gap-6 p-6 glass-card group"
              >
                <motion.div
                  whileHover={{ rotate: [0, -15, 15, -10, 10, 0], scale: 1.2 }}
                  transition={{ duration: 0.45 }}
                  className="text-4xl cursor-default"
                >
                  {m.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-accent-1 group-hover:text-accent-2 transition-colors duration-300">{m.label}</h3>
                  <p className="text-lg text-gray-200">{m.value}</p>
                  {m.description && <p className="text-sm text-gray-400">{m.description}</p>}
                </div>
              </motion.a>
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
