'use client';

import { motion } from 'framer-motion';

const ROW_1 = [
  { text: 'DR 72 Editorial Placement', accent: '#10b981' },
  { text: 'Growth Roar Agency', accent: '#f59e0b' },
  { text: '500+ Backlinks Built', accent: '#06b6d4' },
  { text: '#1 Google Rankings', accent: '#10b981' },
  { text: '45% Outreach Response Rate', accent: '#a78bfa' },
  { text: 'SaaS & E-commerce Growth', accent: '#06b6d4' },
  { text: '95% Client Retention', accent: '#10b981' },
  { text: '3M+ Monthly Organic Reach', accent: '#f59e0b' },
];

const ROW_2 = [
  { text: 'Technical SEO Audits', accent: '#06b6d4' },
  { text: 'Editorial Link Building', accent: '#10b981' },
  { text: 'Head of SEO Department', accent: '#f59e0b' },
  { text: 'Guest Post Placements', accent: '#a78bfa' },
  { text: 'Web & App Monetization', accent: '#10b981' },
  { text: 'B2B Publisher Networks', accent: '#06b6d4' },
  { text: 'Outreach Automation Systems', accent: '#f59e0b' },
  { text: 'Domain Authority Building', accent: '#10b981' },
];

function MarqueeItem({ text, accent }: { text: string; accent: string }) {
  return (
    <div className="flex items-center gap-3 mx-5 shrink-0">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: accent, boxShadow: `0 0 6px ${accent}` }}
      />
      <span
        className="text-xs font-medium whitespace-nowrap"
        style={{ color: '#9ca3af', fontFamily: 'var(--font-jetbrains-mono)' }}
      >
        {text}
      </span>
    </div>
  );
}

export function ClientMarquee() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-8 relative overflow-hidden"
    >
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #050810, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #050810, transparent)' }} />

      {/* Top divider */}
      <div className="divider-glow mb-6" />

      <div className="marquee-pause space-y-3">
        {/* Row 1 — forward */}
        <div className="overflow-hidden">
          <div className="flex marquee-track-fwd">
            {[...ROW_1, ...ROW_1].map((item, i) => (
              <MarqueeItem key={i} {...item} />
            ))}
          </div>
        </div>

        {/* Row 2 — reverse */}
        <div className="overflow-hidden">
          <div className="flex marquee-track-rev">
            {[...ROW_2, ...ROW_2].map((item, i) => (
              <MarqueeItem key={i} {...item} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="divider-glow mt-6" />
    </motion.section>
  );
}
