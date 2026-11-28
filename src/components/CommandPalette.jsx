import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const items = [
  { label: 'Home',           hint: 'Go to page', to: '/' },
  { label: 'About',          hint: 'Go to page', to: '/about' },
  { label: 'Experience',     hint: 'Go to page', to: '/experience' },
  { label: 'Skills',         hint: 'Go to page', to: '/skills' },
  { label: 'Projects',       hint: 'Go to page', to: '/projects' },
  { label: 'Education',      hint: 'Go to page', to: '/education' },
  { label: 'Certifications', hint: 'Go to page', to: '/certifications' },
  { label: 'Hobbies',        hint: 'Go to page', to: '/hobbies' },
  { label: 'Contact',        hint: 'Go to page', to: '/contact' },
  { label: 'Download Resume', hint: 'Open PDF',  href: '/resume.pdf' },
  { label: 'Open GitHub',    hint: 'External',   href: 'https://github.com/Aneeq-uz-Zaman' },
  { label: 'Open LinkedIn',  hint: 'External',   href: 'https://linkedin.com/in/aneeq-uz-zaman' },
  { label: 'Send an Email',  hint: 'Compose',    href: 'mailto:aneeq24dec@gmail.com' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => i.label.toLowerCase().includes(t)) : items;
  }, [q]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 30); }
  }, [open]);

  useEffect(() => { setSel(0); }, [q]);

  const run = (item) => {
    if (!item) return;
    setOpen(false);
    if (item.to) navigate(item.to);
    else if (item.href.startsWith('http')) window.open(item.href, '_blank', 'noopener');
    else window.location.href = item.href;
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { run(results[sel]); }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="fixed bottom-5 left-5 z-[60] flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold text-gray-200 border border-white/20 bg-[#0b1b26]/90 hover:border-accent-1/60 transition-colors"
      >
        <span className="hidden sm:inline">Quick jump</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[10000] flex items-start justify-center pt-[15vh] px-4 bg-black/60"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onMouseDown={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -10, scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0b1b26] shadow-2xl overflow-hidden"
            >
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a page or action…"
                className="w-full px-5 py-4 bg-transparent text-white placeholder-gray-500 outline-none border-b border-white/10"
              />
              <ul className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 && <li className="px-4 py-6 text-center text-gray-500 text-sm">No matches</li>}
                {results.map((it, i) => (
                  <li key={it.label}>
                    <button
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(it)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-left transition-colors ${
                        i === sel ? 'bg-accent-1/15 text-white' : 'text-gray-300'
                      }`}
                    >
                      <span className="font-semibold">{it.label}</span>
                      <span className="text-xs text-gray-500">{it.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
