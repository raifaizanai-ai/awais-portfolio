'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { LampContainer } from '@/components/ui/lamp';
import { FadeIn } from '@/components/ui/AnimatedText';

const TRUST = [
  { value: '500+', label: 'Editorial Links Built' },
  { value: '3M+', label: 'Monthly Organic Reach' },
  { value: '95%', label: 'Client Retention Rate' },
  { value: 'DR 62', label: 'Avg Client DR Achieved' },
];

const CHECKLIST = [
  'Free 30-min strategy call, no obligations',
  'Full technical SEO audit in your first week',
  'Live reporting dashboard from day one',
];

export function LampCTA() {
  return (
    <section className="relative overflow-hidden">
      <LampContainer className="min-h-[80vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center pb-28 space-y-0">
          {/* Tag */}
          <FadeIn>
            <span
              className="inline-block text-sm font-medium tracking-widest uppercase text-[#10b981] mb-6"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Ready to Grow?
            </span>
          </FadeIn>

          {/* Headline */}
          <FadeIn delay={0.1}>
            <h2
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-black leading-[1.08] mb-6 tracking-tight"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Ready to Rank Higher,{' '}
              <span className="gradient-text">Earn Better Links,</span>
              <br />
              <span className="text-white/85">and Actually Monetize?</span>
            </h2>
          </FadeIn>

          {/* Sub */}
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you&apos;re a brand, publisher, SaaS company, or agency — if organic growth
              matters to your business, let&apos;s build the system that delivers it.
              No lock-in. No fluff. Just results.
            </p>
          </FadeIn>

          {/* Checklist */}
          <FadeIn delay={0.25}>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-10">
              {CHECKLIST.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#9ca3af]">
                  <CheckCircle2 size={14} className="text-[#10b981] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-9 py-4 rounded-xl font-bold text-[#050810] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(16,185,129,0.5)]"
                style={{
                  background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                  fontFamily: 'var(--font-space-grotesk)',
                  fontSize: '1rem',
                }}
              >
                Let&apos;s Talk About Your Goals
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-9 py-4 rounded-xl font-semibold border border-white/15 text-white transition-all duration-300 hover:border-[#10b981]/50 hover:bg-[#10b981]/8"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                <Calendar size={18} className="text-[#10b981] shrink-0" />
                Book a Free Call
              </Link>
            </div>
          </FadeIn>

          {/* Trust bar */}
          <FadeIn delay={0.4}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {TRUST.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p
                    className="text-xl sm:text-2xl font-black text-white"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    <span className="gradient-text-static">{value}</span>
                  </p>
                  <p className="text-xs text-[#6b7280] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Note */}
          <FadeIn delay={0.5}>
            <p className="mt-8 text-xs text-[#374151]" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
              No long-term lock-in · Transparent pricing · Growth Roar SEO Department
            </p>
          </FadeIn>
        </div>
      </LampContainer>
    </section>
  );
}
