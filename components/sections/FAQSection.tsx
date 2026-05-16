'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/AnimatedText';

const faqs = [
  {
    q: 'Who do you typically work with?',
    a: 'I work with brands, publishers, SaaS companies, website owners, app owners, and agencies that need SEO, link building, outreach, or monetization. Whether you\'re starting from zero or scaling an existing program, the work gets built around your goals — not a one-size-fits-all package.',
    color: '#10b981',
  },
  {
    q: 'How long does SEO take to show real results?',
    a: 'Most clients see measurable improvements in domain rating and keyword positions within 60–90 days. Significant organic traffic growth typically happens between months 3–6. SEO is a long-term compounding system — the results accelerate over time, not decline. If someone promises page 1 in 2 weeks, run.',
    color: '#06b6d4',
  },
  {
    q: 'What makes your link building different from other services?',
    a: 'Every link is editorial, contextual, and niche-relevant. No PBNs. No link farms. No guest post mills where every article reads like it was written by a robot. I vet every domain for organic traffic, spam score, and editorial standards before a single email goes out — and I have direct relationships with 200+ publishers built over years of outreach.',
    color: '#f59e0b',
  },
  {
    q: 'Do you offer one-off link building or ongoing campaigns?',
    a: 'Both. Some clients need a targeted batch of high-authority links for a specific campaign or product launch. Others want an ongoing monthly outreach partnership. I\'ll recommend what makes the most sense based on your domain rating, competitive landscape, and goals — not whatever costs more.',
    color: '#10b981',
  },
  {
    q: 'Can you help with both web monetization and app monetization?',
    a: 'Yes. For websites and publishers, I set up and optimize ad networks (AdSense, Ezoic, Mediavine, direct deals), affiliate programs, and sponsored content pipelines. For apps, I work on in-app ad placement, subscription conversion flows, and ASO-driven organic growth. Both sides of monetization, handled properly.',
    color: '#06b6d4',
  },
  {
    q: 'How do I get started?',
    a: 'The easiest first step is a free 30-minute discovery call. We\'ll look at where you are, what you\'re trying to achieve, and whether I\'m the right fit. No hard sell, no vague promises — just an honest conversation about your situation. If I can help, I\'ll tell you exactly how. If I can\'t, I\'ll tell you that too.',
    color: '#f59e0b',
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`glass rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen ? 'border-white/20' : 'border-white/8 hover:border-white/14'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        aria-expanded={isOpen}
      >
        <span
          className="text-base font-semibold text-white leading-snug"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 0 : 0 }}
          className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200"
          style={{ background: isOpen ? `${faq.color}20` : 'rgba(255,255,255,0.06)' }}
        >
          {isOpen
            ? <Minus size={14} style={{ color: faq.color }} />
            : <Plus size={14} className="text-[#6b7280]" />
          }
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6">
              <div
                className="h-[1px] mb-4 w-full"
                style={{ background: `linear-gradient(90deg, ${faq.color}30, transparent)` }}
              />
              <p className="text-[#9ca3af] leading-relaxed text-sm">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/3 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Common Questions
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Questions You Probably <span className="gradient-text">Already Have</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-xl mx-auto">
              Straight answers about how the work gets done, what to expect, and who this is for.
            </p>
          </FadeIn>
        </div>

        {/* FAQ accordion */}
        <FadeIn delay={0.2} className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={open === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </FadeIn>

        {/* Bottom CTA */}
        <FadeIn delay={0.3} className="mt-12 text-center">
          <p className="text-[#6b7280] text-sm mb-4">
            Still have a specific question? Just ask directly.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:shadow-xl hover:shadow-[#10b981]/25 transition-all duration-300 hover:scale-[1.02]"
          >
            Ask Awais Directly
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
