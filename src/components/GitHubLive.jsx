import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const USER = 'Aneeq-uz-Zaman';
const CACHE_KEY = 'gh-live-v1';

const langColors = {
  Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', C: '#8a94a6',
  'C++': '#f34b7d', HTML: '#e34c26', 'Jupyter Notebook': '#DA5B0B', Assembly: '#6E4C13', CSS: '#563d7c',
};

function timeAgo(iso) {
  const d = Math.max(1, Math.floor((Date.now() - new Date(iso)) / 86400000));
  if (d < 2) return 'today';
  if (d < 30) return `${d}d ago`;
  if (d < 365) return `${Math.floor(d / 30)}mo ago`;
  return `${Math.floor(d / 365)}y ago`;
}

export default function GitHubLive() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached) { setData(cached); return; }
    } catch { /* ignore */ }

    fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((repos) => {
        const own = repos.filter((r) => !r.fork);
        const langs = {};
        own.forEach((r) => { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
        const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
        const topLangs = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6)
          .map(([name, n]) => ({ name, pct: Math.round((n / total) * 100) }));
        const latest = own.slice(0, 4).map((r) => ({
          name: r.name, url: r.html_url, desc: r.description, lang: r.language, pushed: r.pushed_at,
        }));
        const out = { count: own.length, topLangs, latest };
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(out)); } catch { /* ignore */ }
        if (!cancelled) setData(out);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card p-6 md:p-8 mb-14 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <h3 className="text-2xl md:text-3xl font-bold heading-gradient">Live from GitHub</h3>
        <span className="flex items-center gap-2 text-xs font-semibold text-gray-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          {data.count} public repos · synced just now
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-semibold text-accent-2 mb-4 uppercase tracking-widest">Top languages</h4>
          <div className="space-y-3">
            {data.topLangs.map((l, i) => (
              <div key={l.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-200 font-semibold">{l.name}</span>
                  <span className="text-gray-400">{l.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ background: langColors[l.name] || '#2ed3b7' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-accent-2 mb-4 uppercase tracking-widest">Latest activity</h4>
          <ul className="space-y-3">
            {data.latest.map((r) => (
              <li key={r.name}>
                <a href={r.url} target="_blank" rel="noopener noreferrer"
                  className="block px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:border-accent-1/50 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-white truncate">{r.name}</span>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{timeAgo(r.pushed)}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                    {r.lang && (
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full" style={{ background: langColors[r.lang] || '#2ed3b7' }} />
                        {r.lang}
                      </span>
                    )}
                    {r.desc && <span className="truncate">{r.desc}</span>}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 text-center md:text-left">
        <a href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer"
          className="inline-block px-6 py-2.5 rounded-full text-sm font-bold border border-white/25 text-white hover:bg-white/10 transition-colors">
          View GitHub profile ↗
        </a>
      </div>
    </motion.div>
  );
}
