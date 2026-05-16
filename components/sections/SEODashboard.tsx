'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Link2, BarChart3, Target } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const CHART_PATH =
  'M 0 65 L 27 60 L 55 68 L 82 55 L 109 48 L 136 40 L 164 33 L 191 26 L 218 20 L 245 16 L 273 11 L 300 7';

const CHART_AREA =
  'M 0 65 L 27 60 L 55 68 L 82 55 L 109 48 L 136 40 L 164 33 L 191 26 L 218 20 L 245 16 L 273 11 L 300 7 L 300 80 L 0 80 Z';

const keywords = [
  { kw: 'seo-strategy-guide-2025', vol: '3.2K', pos: 1, delta: '+2', color: '#10b981' },
  { kw: 'link-building-techniques', vol: '2.8K', pos: 2, delta: '+5', color: '#10b981' },
  { kw: 'outreach-email-templates', vol: '1.9K', pos: 3, delta: '—', color: '#6b7280' },
  { kw: 'web-monetization-playbook', vol: '1.5K', pos: 4, delta: '+3', color: '#10b981' },
];

const recentLinks = [
  { dr: 71, color: '#10b981' },
  { dr: 68, color: '#10b981' },
  { dr: 62, color: '#06b6d4' },
  { dr: 58, color: '#06b6d4' },
  { dr: 55, color: '#f59e0b' },
  { dr: 48, color: '#f59e0b' },
];

function CountUp({ to, suffix = '', duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (ref.current) ref.current.textContent = `${Math.round(eased * to)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, suffix, duration]);

  return <span ref={ref}>0{suffix}</span>;
}

const highlights = [
  { icon: TrendingUp, label: 'Traffic Growth', value: '+284%', desc: 'month over month', color: '#10b981' },
  { icon: Link2, label: 'Links Acquired', value: '500+', desc: 'high-authority', color: '#06b6d4' },
  { icon: BarChart3, label: 'Keywords Ranked', value: '120+', desc: 'page 1 positions', color: '#f59e0b' },
  { icon: Target, label: 'Domain Rating', value: 'DR 62', desc: 'average client lift', color: '#a78bfa' },
];

export function SEODashboard() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-10%' });
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    if (inView) setTimeout(() => setChartReady(true), 300);
  }, [inView]);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/3 to-transparent pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Live Performance
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Results You Can <span className="gradient-text">Measure in Real Time</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Every campaign runs with full transparency. Clients get access to live dashboards
              tracking rankings, traffic, and link velocity in real time.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left — highlights */}
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, value, desc, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-premium rounded-2xl p-5 border border-white/8 hover:border-white/16 transition-all group card-shine animated-border"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={17} style={{ color }} />
                  </div>
                  <p
                    className="text-xl font-black mb-0.5"
                    style={{ color, fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {value}
                  </p>
                  <p className="text-xs font-semibold text-white/80">{label}</p>
                  <p className="text-[11px] text-[#6b7280] mt-0.5">{desc}</p>
                </motion.div>
              ))}
            </div>

            <FadeIn delay={0.4}>
              <div className="glass rounded-2xl p-6 border border-white/8">
                <p className="text-sm font-semibold text-white mb-4">Recent Backlink Acquisitions</p>
                <div className="flex flex-wrap gap-2">
                  {recentLinks.map(({ dr, color }, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.07 }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold border"
                      style={{
                        background: `${color}12`,
                        borderColor: `${color}30`,
                        color,
                        fontFamily: 'var(--font-jetbrains-mono)',
                      }}
                    >
                      DR {dr}
                    </motion.span>
                  ))}
                  <span
                    className="px-3 py-1.5 rounded-lg text-xs text-[#6b7280] border border-white/8"
                    style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                  >
                    +hundreds more
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-premium rounded-2xl border border-white/10 overflow-hidden"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(16,185,129,0.08)' }}
          >
            {/* Dashboard header bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/8 bg-white/2">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <span
                  className="text-[11px] text-[#4b5563] ml-2"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  client-seo-dashboard.awais.com
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
                </span>
                <span
                  className="text-[10px] text-[#10b981]"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  Live
                </span>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {/* Top metric cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Organic Traffic', value: 284510, suffix: '', delta: '+284%', color: '#10b981' },
                  { label: 'Domain Rating', value: 62, suffix: '', delta: 'DR', color: '#06b6d4' },
                  { label: 'Backlinks', value: 523, suffix: '', delta: 'Total', color: '#f59e0b' },
                ].map(({ label, value, suffix, delta, color }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3 border border-white/6"
                    style={{ background: `${color}08` }}
                  >
                    <p className="text-[10px] text-[#6b7280] mb-1" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                      {label}
                    </p>
                    <p
                      className="text-lg font-black"
                      style={{ color, fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      <CountUp to={value} suffix={suffix} />
                    </p>
                    <p className="text-[10px] font-medium mt-0.5" style={{ color }}>
                      {delta}
                    </p>
                  </div>
                ))}
              </div>

              {/* Sparkline chart */}
              <div className="rounded-xl p-4 border border-white/6 bg-white/2">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-medium text-white/70">Organic Traffic — 12 months</span>
                  <span
                    className="text-[10px] text-[#10b981]"
                    style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                  >
                    ↑ 284%
                  </span>
                </div>
                <svg viewBox="0 0 300 80" className="w-full" style={{ height: 80 }}>
                  <defs>
                    <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Area fill */}
                  {chartReady && (
                    <motion.path
                      d={CHART_AREA}
                      fill="url(#chart-gradient)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  )}
                  {/* Line */}
                  {chartReady && (
                    <motion.path
                      d={CHART_PATH}
                      stroke="#10b981"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }}
                      style={{ filter: 'drop-shadow(0 0 4px rgba(16,185,129,0.6))' }}
                    />
                  )}
                  {/* End dot */}
                  {chartReady && (
                    <motion.circle
                      cx="300" cy="7" r="3"
                      fill="#10b981"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.1 }}
                      style={{ filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.9))' }}
                    />
                  )}
                </svg>
              </div>

              {/* Keywords table */}
              <div className="rounded-xl border border-white/6 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/6 bg-white/2">
                  <span className="text-[11px] font-semibold text-white/70">Top Keyword Rankings</span>
                  <span className="text-[10px] text-[#6b7280]" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                    vol / pos
                  </span>
                </div>
                {keywords.map(({ kw, vol, pos, delta, color }, i) => (
                  <motion.div
                    key={kw}
                    initial={{ opacity: 0, x: 10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className="flex items-center justify-between px-4 py-2.5 border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="text-[10px] font-bold shrink-0"
                        style={{ color, fontFamily: 'var(--font-jetbrains-mono)' }}
                      >
                        #{pos}
                      </span>
                      <span className="text-[11px] text-[#9ca3af] truncate" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                        {kw}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-2">
                      <span className="text-[10px] text-[#6b7280]">{vol}</span>
                      <span
                        className="text-[10px] font-medium"
                        style={{ color, fontFamily: 'var(--font-jetbrains-mono)' }}
                      >
                        {delta}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
