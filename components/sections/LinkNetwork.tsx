'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn } from '@/components/ui/AnimatedText';

const CENTER = { x: 250, y: 180 };

const NODES = [
  { id: 'n0', x: 390, y: 180, label: 'Tech Review', dr: 71, color: '#10b981', dur: '2.2s' },
  { id: 'n1', x: 320, y: 62,  label: 'Industry News', dr: 68, color: '#10b981', dur: '2.8s' },
  { id: 'n2', x: 180, y: 62,  label: 'Media Hub', dr: 62, color: '#06b6d4', dur: '3.1s' },
  { id: 'n3', x: 110, y: 180, label: 'SaaS Blog', dr: 58, color: '#06b6d4', dur: '2.5s' },
  { id: 'n4', x: 180, y: 298, label: 'Niche Site', dr: 48, color: '#f59e0b', dur: '2.0s' },
  { id: 'n5', x: 320, y: 298, label: 'Resource Hub', dr: 55, color: '#f59e0b', dur: '3.4s' },
];

const STATS = [
  { label: 'Authority Sites Connected', value: '500+' },
  { label: 'Avg Domain Rating', value: 'DR 58+' },
  { label: 'Avg Response Rate', value: '45%' },
  { label: 'Active Partnerships', value: '200+' },
];

export function LinkNetwork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#06b6d4]/4 via-transparent to-[#10b981]/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left — network SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="glass-premium rounded-3xl p-4 border border-white/10"
              style={{ boxShadow: '0 16px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(6,182,212,0.08)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2 px-2">
                <span
                  className="text-[10px] text-[#4b5563] tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  Link Network · Live View
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
                  </span>
                  <span className="text-[10px] text-[#10b981]" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                    Active
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 500 360"
                className="w-full h-auto"
                aria-label="Link building network visualization"
                role="img"
              >
                {/* Flowing edges */}
                {NODES.map(({ id, x, y, color }) => (
                  <g key={`edge-${id}`}>
                    {/* Base edge */}
                    <line
                      x1={CENTER.x} y1={CENTER.y}
                      x2={x} y2={y}
                      stroke={color}
                      strokeWidth="1"
                      strokeOpacity="0.15"
                    />
                    {/* Animated flowing dashes */}
                    <line
                      x1={CENTER.x} y1={CENTER.y}
                      x2={x} y2={y}
                      stroke={color}
                      strokeWidth="1.5"
                      strokeOpacity="0.5"
                      strokeDasharray="5 5"
                      className="flow-edge"
                    />
                    {/* Animated packet */}
                    <circle r="2.5" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
                      <animateMotion
                        dur={NODES.find(n => n.id === id)?.dur ?? '2s'}
                        repeatCount="indefinite"
                        path={`M ${CENTER.x} ${CENTER.y} L ${x} ${y}`}
                      />
                    </circle>
                  </g>
                ))}

                {/* Center node */}
                <g>
                  <circle
                    cx={CENTER.x} cy={CENTER.y} r="32"
                    fill="rgba(16,185,129,0.08)"
                    stroke="rgba(16,185,129,0.3)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={CENTER.x} cy={CENTER.y} r="22"
                    fill="rgba(16,185,129,0.15)"
                    stroke="rgba(16,185,129,0.5)"
                    strokeWidth="1"
                  />
                  <text
                    x={CENTER.x} y={CENTER.y - 4}
                    textAnchor="middle"
                    fill="#10b981"
                    fontSize="8"
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight="700"
                  >
                    CLIENT
                  </text>
                  <text
                    x={CENTER.x} y={CENTER.y + 7}
                    textAnchor="middle"
                    fill="#10b981"
                    fontSize="8"
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight="700"
                  >
                    DOMAIN
                  </text>
                  {/* Pulse rings */}
                  <circle cx={CENTER.x} cy={CENTER.y} r="32" fill="none" stroke="#10b981" strokeWidth="1" strokeOpacity="0.2">
                    <animate attributeName="r" values="32;48;32" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.2;0;0.2" dur="3s" repeatCount="indefinite" />
                  </circle>
                </g>

                {/* Outer nodes */}
                {NODES.map(({ id, x, y, label, dr, color }, i) => (
                  <motion.g
                    key={id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  >
                    <circle
                      cx={x} cy={y} r="20"
                      fill={`${color}12`}
                      stroke={color}
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <text
                      x={x} y={y - 3}
                      textAnchor="middle"
                      fill={color}
                      fontSize="9"
                      fontFamily="'JetBrains Mono', monospace"
                      fontWeight="700"
                    >
                      DR {dr}
                    </text>
                    <text
                      x={x} y={y + 8}
                      textAnchor="middle"
                      fill="#9ca3af"
                      fontSize="7"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {label}
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>
          </motion.div>

          {/* Right — text */}
          <div className="space-y-7">
            <FadeIn>
              <span
                className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                Link Building Network
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                A Backlink Network That{' '}
                <span className="gradient-text">Compounds Authority</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-[#9ca3af] leading-relaxed">
                Awais has built a proprietary network of publisher relationships across hundreds
                of high-authority domains. Every link placed is contextual, editorial, and
                built to pass maximum authority — no PBNs, no spam, no shortcuts.
              </p>
            </FadeIn>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map(({ label, value }, i) => (
                <FadeIn key={label} delay={0.3 + i * 0.07}>
                  <div className="glass-premium rounded-xl p-4 border border-white/8 hover:border-[#10b981]/25 transition-all">
                    <p
                      className="text-xl font-black gradient-text-static mb-1"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      {value}
                    </p>
                    <p className="text-xs text-[#6b7280]">{label}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.5}>
              <div className="flex flex-wrap gap-2">
                {['Editorial Only', 'DR 40+ Minimum', 'Niche Relevant', 'Dofollow Links', 'No PBN'].map((tag) => (
                  <span
                    key={tag}
                    className="tag-pill bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
