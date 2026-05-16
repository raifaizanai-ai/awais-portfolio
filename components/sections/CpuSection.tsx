'use client';

import { FadeIn } from '@/components/ui/AnimatedText';
import { CpuArchitecture } from '@/components/ui/cpu-architecture';
import { motion } from 'framer-motion';

const pillars = [
  { label: 'Content Strategy', color: '#10b981', desc: 'Keyword clusters, content calendars, semantic siloing' },
  { label: 'Link Acquisition', color: '#06b6d4', desc: 'Editorial placements, DR 50+ domains, niche relevance' },
  { label: 'Technical SEO', color: '#f59e0b', desc: 'Core Web Vitals, crawl budget, schema, log analysis' },
  { label: 'Data & Analytics', color: '#a78bfa', desc: 'GSC, Ahrefs, SEMrush, custom tracking dashboards' },
];

export function CpuSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              SEO Architecture
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              How the <span className="gradient-text">SEO System</span> is Wired
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Every signal flows through a connected architecture — content, links, technical
              foundations, and data all feeding a single outcome: rankings and revenue.
            </p>
          </FadeIn>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* CPU diagram */}
          <div className="shrink-0">
            <CpuArchitecture />
          </div>

          {/* Pillars grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {pillars.map(({ label, color, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass-premium rounded-xl p-5 border border-white/8 hover:border-white/15 transition-all group animated-border card-shine"
              >
                <div
                  className="w-2 h-2 rounded-full mb-3"
                  style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                />
                <h3
                  className="font-semibold text-white mb-1 text-sm"
                  style={{ fontFamily: 'var(--font-space-grotesk)', color }}
                >
                  {label}
                </h3>
                <p className="text-xs text-[#6b7280] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
