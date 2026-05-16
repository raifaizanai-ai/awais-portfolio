'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, BarChart3, Link2, TrendingUp, Repeat, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Deep SEO Audit',
    desc: 'We find exactly where you\'re losing rankings and traffic — technical issues, content gaps, and competitor advantages you didn\'t know existed.',
    color: '#10b981',
  },
  {
    icon: BarChart3,
    step: '02',
    title: 'Clear Growth Roadmap',
    desc: 'You get a prioritized plan with your fastest wins first — not a 200-item spreadsheet no one touches, but a focused strategy you can act on.',
    color: '#06b6d4',
  },
  {
    icon: Link2,
    step: '03',
    title: 'Outreach & Link Acquisition',
    desc: 'Real outreach to real publishers. Every backlink is earned through genuine relationships — no PBNs, no link directories, no shortcuts.',
    color: '#f59e0b',
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Content & On-Page Wins',
    desc: 'Existing pages get optimized for the queries that bring customers. Content gaps get filled. Your site starts answering the questions buyers search for.',
    color: '#10b981',
  },
  {
    icon: Repeat,
    step: '05',
    title: 'Track, Adapt & Scale',
    desc: 'Rankings are tracked weekly. When Google updates, we adapt before your competitors do. What\'s working gets doubled down on immediately.',
    color: '#06b6d4',
  },
  {
    icon: CheckCircle2,
    step: '06',
    title: 'Traffic Becomes Revenue',
    desc: 'SEO without monetization is just vanity metrics. We close the loop — organic growth flows into leads, subscribers, ad revenue, and real business outcomes.',
    color: '#f59e0b',
  },
];

export function SEOSystem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              The Growth System
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              A Proven <span className="gradient-text">6-Step SEO System</span> That Scales
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Every engagement follows the same systematic process — from audit to revenue.
              No black boxes, no mystery. You always know exactly what&apos;s happening and why.
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#10b981]/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map(({ icon: Icon, step, title, desc, color }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-2xl p-6 border border-white/8 hover:border-white/15 relative group animated-border transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${color}15` }}
                  >
                    <Icon size={22} style={{ color }} />
                  </div>
                  <span
                    className="text-4xl font-black text-white/5"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {step}
                  </span>
                </div>
                <h3
                  className="text-base font-semibold text-white mb-2"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {title}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">{desc}</p>

                {/* Step indicator dot */}
                <div
                  className="hidden lg:block absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#050810]"
                  style={{ background: color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
