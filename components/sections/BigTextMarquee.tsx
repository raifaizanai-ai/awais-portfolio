'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ROW_1 = [
  'SEO Strategy',
  '·',
  'Outreach',
  '·',
  'Link Building',
  '·',
  'Monetization',
  '·',
  'Guest Posting',
  '·',
  'Authority',
  '·',
];

const ROW_2 = [
  'Growth Roar',
  '·',
  'Rankings',
  '·',
  'Backlinks',
  '·',
  'Domain Rating',
  '·',
  'Traffic',
  '·',
  'Conversion',
  '·',
];

function BigMarqueeTrack({
  items,
  direction,
  speed,
}: {
  items: string[];
  direction: 'fwd' | 'rev';
  speed: number;
}) {
  const isDot = (s: string) => s === '·';

  return (
    <div className="overflow-hidden py-1" aria-hidden>
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `${direction === 'fwd' ? 'marquee-fwd' : 'marquee-rev'} ${speed}s linear infinite`,
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-space-grotesk)',
              fontSize: 'clamp(3rem, 7vw, 7.5rem)',
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              marginRight: isDot(item) ? '0.5em' : '0.4em',
              whiteSpace: 'nowrap',
              // Alternating: filled gradient vs outlined
              ...(isDot(item)
                ? {
                    color: '#10b981',
                    filter: 'drop-shadow(0 0 12px rgba(16,185,129,0.6))',
                  }
                : i % 4 === 0
                  ? {
                      // Filled gradient
                      background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }
                  : {
                      // Outlined ghost text
                      color: 'transparent',
                      WebkitTextStroke: '1.5px rgba(255,255,255,0.12)',
                    }),
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BigTextMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity, scale }}
      className="relative overflow-hidden py-6 sm:py-10"
    >
      {/* Top border */}
      <div className="divider-glow mb-5 sm:mb-8" />

      {/* Vignette masks */}
      <div
        className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #050810 0%, transparent 100%)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #050810 0%, transparent 100%)' }}
      />

      <div className="space-y-1 sm:space-y-2">
        <BigMarqueeTrack items={ROW_1} direction="fwd" speed={55} />
        <BigMarqueeTrack items={ROW_2} direction="rev" speed={45} />
      </div>

      {/* Bottom border */}
      <div className="divider-glow mt-5 sm:mt-8" />
    </motion.section>
  );
}
