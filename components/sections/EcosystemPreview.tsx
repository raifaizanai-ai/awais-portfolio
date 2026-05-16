'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Search, Link2, FileText, Globe, Smartphone, Zap, ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const items = [
  { icon: Search, label: 'SEO Services', sub: 'Rankings that last', color: '#10b981' },
  { icon: Zap, label: 'Outreach Campaigns', sub: '40%+ response rates', color: '#06b6d4' },
  { icon: Link2, label: 'Link Building', sub: 'DR 50+ placements', color: '#f59e0b' },
  { icon: FileText, label: 'Guest Posting', sub: 'Authority blog placements', color: '#10b981' },
  { icon: Globe, label: 'Web Monetization', sub: 'Multiple revenue streams', color: '#06b6d4' },
  { icon: Smartphone, label: 'App Monetization', sub: 'Higher ARPU, less spend', color: '#f59e0b' },
];

export function EcosystemPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              The Ecosystem
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              One Expert. A Complete <span className="gradient-text">SEO Ecosystem.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-xl mx-auto">
              Every service works independently or as an integrated system — delivering results
              that compound across SEO, authority, and revenue.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {items.map(({ icon: Icon, label, sub, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass rounded-2xl p-6 border border-white/8 hover:border-white/20 transition-all group animated-border text-center"
              whileHover={{ y: -4 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform"
                style={{ background: `${color}15` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="text-xs mt-1" style={{ color, opacity: 0.8, fontFamily: 'var(--font-jetbrains-mono)' }}>{sub}</p>
            </motion.div>
          ))}
        </div>

        <FadeIn className="text-center">
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:shadow-xl hover:shadow-[#10b981]/25 transition-all duration-300 hover:scale-[1.02]"
          >
            Explore Full Ecosystem
            <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
