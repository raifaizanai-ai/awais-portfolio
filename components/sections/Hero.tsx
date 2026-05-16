'use client';

import { motion, useMotionValue, useTransform, useScroll, useSpring } from 'framer-motion';
import { useRef, Fragment } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, Mail, TrendingUp, Link2, Globe, BarChart3 } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/Icons';
import Link from 'next/link';
import { SparklesCore } from '@/components/ui/sparkles';

const SEOGlobe = dynamic(
  () => import('@/components/3d/SEOGlobe').then((m) => m.SEOGlobe),
  { ssr: false, loading: () => <div className="w-full h-full" /> },
);

const stats = [
  { value: '500+', label: 'High-Auth Links', icon: Link2, color: '#10b981' },
  { value: '200+', label: 'Publisher Partners', icon: Globe, color: '#06b6d4' },
  { value: '10x', label: 'Avg Traffic Lift', icon: TrendingUp, color: '#f59e0b' },
];

const floatingChips = [
  { text: 'DR 72 Placement', color: '#10b981', x: 'right-4 sm:right-6', y: 'top-14', delay: 0 },
  { text: '#1 Google', color: '#06b6d4', x: 'left-2 sm:left-4', y: 'bottom-24', delay: 0.8 },
  { text: 'Outreach 45%↑', color: '#f59e0b', x: 'right-12 sm:right-16', y: 'bottom-16', delay: 0.4 },
  { text: 'Traffic +840%', color: '#a78bfa', x: 'left-10 sm:left-12', y: 'top-28', delay: 1.2 },
];

// Word-by-word reveal — Salo.uk / Aerukart signature technique
type HeadlineWord = { text: string; className?: string };

function HeadlineReveal({ words, baseDelay = 2.9 }: { words: HeadlineWord[]; baseDelay?: number }) {
  return (
    <>
      {words.map(({ text, className }, i) => (
        <Fragment key={i}>
          <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
            <motion.span
              className={className}
              style={{ display: 'inline-block' }}
              initial={{ y: '115%', skewX: 8, skewY: 1 }}
              animate={{ y: 0, skewX: 0, skewY: 0 }}
              transition={{
                duration: 0.9,
                delay: baseDelay + i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {text}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  );
}

const headlineWords: HeadlineWord[] = [
  { text: 'Building' },
  { text: 'Authority,', className: 'shimmer-text' },
  { text: 'Rankings' },
  { text: '&', className: 'shimmer-text' },
  { text: 'Revenue', className: 'shimmer-text' },
  { text: 'Through' },
  { text: 'SEO-Led' },
  { text: 'Growth' },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useTransform(mouseX, (v) => `${v}px`);
  const glowY = useTransform(mouseY, (v) => `${v}px`);

  // Parallax for orbs
  const { scrollY } = useScroll();
  const orbY1 = useTransform(scrollY, [0, 800], [0, -120]);
  const orbY2 = useTransform(scrollY, [0, 800], [0, 80]);
  const orbSpring1 = useSpring(orbY1, { stiffness: 60, damping: 20 });
  const orbSpring2 = useSpring(orbY2, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 scanlines"
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        <SparklesCore
          id="hero-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={50}
          particleColor="#10b981"
          speed={0.35}
          className="w-full h-full"
        />
      </div>

      {/* Mouse-follow glow */}
      <motion.div
        className="absolute pointer-events-none rounded-full"
        style={{
          left: glowX,
          top: glowY,
          x: '-50%',
          y: '-50%',
          width: 900,
          height: 900,
          background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Parallax ambient orbs */}
      <motion.div
        style={{ y: orbSpring1 }}
        className="absolute top-1/3 left-[8%] w-[700px] h-[700px] rounded-full pointer-events-none"
        aria-hidden
      >
        <div className="w-full h-full rounded-full bg-[#10b981]/6 blur-[160px]" />
      </motion.div>
      <motion.div
        style={{ y: orbSpring2 }}
        className="absolute bottom-1/4 right-[8%] w-[600px] h-[600px] rounded-full pointer-events-none"
        aria-hidden
      >
        <div className="w-full h-full rounded-full bg-[#06b6d4]/5 blur-[140px]" />
      </motion.div>
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full bg-[#f59e0b]/3 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center">

          {/* ── Left text ── */}
          <div className="space-y-7">

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.8 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-premium border border-[#10b981]/25 text-sm border-pulse"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
              </span>
              <span
                className="text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)', fontSize: '0.72rem' }}
              >
                Outreach Manager &amp; Head of SEO · Growth Roar
              </span>
            </motion.div>

            {/* Headline — word-by-word reveal */}
            <h1
              className="text-[2.6rem] sm:text-[3.4rem] xl:text-[4.5rem] font-black leading-[1.06] tracking-tight"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              <HeadlineReveal words={headlineWords} baseDelay={2.9} />
            </h1>

            {/* Subheading — blur+fade reveal */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 3.55 }}
              className="text-base sm:text-lg text-[#9ca3af] leading-relaxed max-w-lg"
            >
              I help brands, publishers, SaaS companies, and website owners rank higher,
              earn powerful backlinks, and turn organic traffic into real revenue —
              through proven systems, not guesswork.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 3.65 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/ecosystem"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-[#050810] shadow-lg shadow-[#10b981]/20 hover:shadow-xl hover:shadow-[#10b981]/40 hover:scale-[1.04] transition-all duration-300"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Explore Services
                <ArrowRight size={17} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold glass-premium border border-white/12 text-white hover:border-[#10b981]/50 hover:bg-[#10b981]/5 transition-all duration-300"
              >
                Book a Free Call
              </Link>
            </motion.div>

            {/* Social row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.75 }}
              className="flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="https://www.linkedin.com/in/awais-tanveer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Awais Tanveer on LinkedIn"
                className="flex items-center gap-2 text-sm text-[#6b7280] hover:text-[#10b981] transition-colors"
              >
                <LinkedInIcon size={15} />
                LinkedIn
              </a>
              <span className="w-1 h-1 rounded-full bg-white/15" />
              <a
                href="mailto:hello@awais.com"
                className="flex items-center gap-2 text-sm text-[#6b7280] hover:text-[#10b981] transition-colors"
              >
                <Mail size={15} />
                hello@awais.com
              </a>
              <span className="w-1 h-1 rounded-full bg-white/15 hidden sm:block" />
              <span className="hidden sm:flex items-center gap-2 text-sm text-[#6b7280]">
                <BarChart3 size={15} className="text-[#10b981]" />
                Growth Roar
              </span>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.8 }}
              className="grid grid-cols-3 gap-4 pt-5 border-t border-white/8"
            >
              {stats.map(({ value, label, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 3.9 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon size={13} style={{ color }} />
                    <span
                      className="text-[1.7rem] font-black leading-none stat-glow"
                      style={{ fontFamily: 'var(--font-space-grotesk)', color }}
                    >
                      {value}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6b7280] uppercase tracking-wide">{label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Right 3D Globe ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.3, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[420px] lg:h-[580px] hidden sm:block"
          >
            <SEOGlobe />

            {/* Floating chips */}
            {floatingChips.map(({ text, color, x, y, delay }) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { delay: 3.8 + delay, duration: 0.5 },
                  scale: { delay: 3.8 + delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay },
                }}
                className={`absolute ${x} ${y} glass-premium rounded-xl px-3.5 py-2.5 border`}
                style={{ borderColor: `${color}30` }}
              >
                <p
                  className="text-xs font-semibold"
                  style={{ color, fontFamily: 'var(--font-jetbrains-mono)', fontSize: '0.7rem' }}
                >
                  {text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase text-[#374151]"
          style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-10 bg-gradient-to-b from-[#10b981]/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
