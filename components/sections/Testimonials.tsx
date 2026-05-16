'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const testimonials = [
  {
    name: 'James Whitfield',
    role: 'CEO',
    company: 'Digital Publisher',
    content:
      "Awais's outreach and SEO strategy took our domain rating from 18 to 62 in under 8 months. The link quality and communication are unmatched. Every backlink came from a relevant, high-authority source.",
    accentColor: '#10b981',
    initials: 'JW',
    result: 'DR 18 → 62 in 8 months',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Marketing',
    company: 'SaaS Startup',
    content:
      "Working with Awais felt like having an SEO co-founder. He built our entire organic strategy from scratch — keyword clusters, outreach SOPs, and content calendars — and our traffic 4x'd in 6 months.",
    accentColor: '#06b6d4',
    initials: 'SC',
    result: '4× organic traffic in 6 months',
  },
  {
    name: 'Omar Farouq',
    role: 'Founder',
    company: 'Media Network',
    content:
      "Our monetization went from stagnant ad revenue to a diversified multi-stream system. Awais understood the intersection of SEO and revenue in a way no other consultant did. Absolute game-changer.",
    accentColor: '#f59e0b',
    initials: 'OF',
    result: '3× monthly revenue in 4 months',
  },
  {
    name: 'Priya Sharma',
    role: 'Growth Lead',
    company: 'E-commerce Brand',
    content:
      "50+ editorial placements in 90 days. Awais's outreach campaigns are surgical — the right sites, the right anchors, the right timing. Our competitors couldn't figure out how we climbed so fast.",
    accentColor: '#a78bfa',
    initials: 'PS',
    result: '50+ links in 90 days',
  },
  {
    name: 'Tom Becker',
    role: 'CTO',
    company: 'Tech Blog Network',
    content:
      "The technical SEO audit alone was worth 10x the investment. Awais identified crawl budget issues, duplicate content problems, and Core Web Vitals bottlenecks that our team had missed for years.",
    accentColor: '#10b981',
    initials: 'TB',
    result: 'Core Web Vitals issues eliminated',
  },
  {
    name: 'Layla Al-Hassan',
    role: 'Digital Director',
    company: 'B2B Agency',
    content:
      "We were stuck at page 2 for our most competitive keywords. Three months of Awais's link building + on-page work and we hit position 3 for a 50k/mo keyword. Measurable, repeatable results.",
    accentColor: '#06b6d4',
    initials: 'LA',
    result: 'Position 3 for 50K/mo keyword',
  },
];

const AUTO_DURATION = 5000;

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [key, setKey] = useState(0);

  const go = useCallback(
    (idx: number) => {
      setDirection(idx > current ? 1 : -1);
      setCurrent((idx + testimonials.length) % testimonials.length);
      setKey((k) => k + 1);
    },
    [current],
  );

  const next = useCallback(() => go(current + 1), [current, go]);
  const prev = useCallback(() => go(current - 1), [current, go]);

  useEffect(() => {
    const id = setTimeout(next, AUTO_DURATION);
    return () => clearTimeout(id);
  }, [current, next]);

  const t = testimonials[current];

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 40, scale: 0.97 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d: number) => ({ opacity: 0, x: d * -40, scale: 0.97 }),
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${t.accentColor}05 0%, transparent 70%)`,
          transition: 'background 0.8s ease',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14 space-y-3">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Client Voices
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Trusted by <span className="gradient-text">Growth-Focused</span> Teams
            </h2>
          </FadeIn>
        </div>

        {/* Main testimonial */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="glass-premium rounded-3xl p-8 sm:p-12 border relative overflow-hidden"
              style={{ borderColor: `${t.accentColor}25` }}
            >
              {/* Top-right quote icon */}
              <Quote
                size={72}
                className="absolute top-6 right-8 opacity-5"
                style={{ color: t.accentColor }}
              />

              {/* Result badge */}
              <div className="mb-6">
                <span
                  className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border font-medium"
                  style={{
                    background: `${t.accentColor}12`,
                    borderColor: `${t.accentColor}30`,
                    color: t.accentColor,
                    fontFamily: 'var(--font-jetbrains-mono)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.accentColor }} />
                  {t.result}
                </span>
              </div>

              {/* Quote */}
              <blockquote
                className="text-lg sm:text-xl text-white/85 leading-relaxed mb-10 max-w-3xl"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                &ldquo;{t.content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black"
                  style={{
                    background: `linear-gradient(135deg, ${t.accentColor}, ${t.accentColor}88)`,
                    color: '#050810',
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-[#6b7280]">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
                <div
                  key={key}
                  className="h-full testimonial-progress rounded-full"
                  style={{ background: `linear-gradient(90deg, ${t.accentColor}, ${t.accentColor}88)` }}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex items-center justify-between mt-6">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 6,
                    height: 6,
                    background: i === current ? t.accentColor : 'rgba(255,255,255,0.2)',
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl glass-premium border border-white/10 flex items-center justify-center text-[#6b7280] hover:text-white hover:border-white/25 transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl glass-premium border border-white/10 flex items-center justify-center text-[#6b7280] hover:text-white hover:border-white/25 transition-all"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Mini avatar strip */}
        <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
          {testimonials.map((item, i) => (
            <motion.button
              key={i}
              onClick={() => go(i)}
              whileHover={{ scale: 1.1 }}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all"
              style={{
                background: i === current
                  ? `linear-gradient(135deg, ${item.accentColor}, ${item.accentColor}80)`
                  : 'rgba(255,255,255,0.06)',
                color: i === current ? '#050810' : '#6b7280',
                border: `1px solid ${i === current ? item.accentColor + '50' : 'rgba(255,255,255,0.08)'}`,
              }}
              aria-label={`View testimonial from ${item.name}`}
            >
              {item.initials}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
