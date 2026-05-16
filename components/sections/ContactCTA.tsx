'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/Icons';
import { FadeIn } from '@/components/ui/AnimatedText';

export function ContactCTA() {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="glass rounded-3xl p-12 border border-white/8 relative overflow-hidden">
          {/* Glow orbs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#10b981]/15 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#06b6d4]/15 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative space-y-6">
            <FadeIn>
              <span
                className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                Let&apos;s Work Together
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                className="text-3xl sm:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Ready to Build Authority &{' '}
                <span className="gradient-text">Scale Your Growth?</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-[#9ca3af] max-w-xl mx-auto leading-relaxed">
                Whether you need SEO strategy, link building, outreach campaigns, or
                monetization systems — let&apos;s build something powerful together.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:shadow-xl hover:shadow-[#10b981]/30 transition-all duration-300 hover:scale-[1.02]"
              >
                Start a Project
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://www.linkedin.com/in/awais-tanveer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold glass border border-white/10 text-white hover:border-[#10b981]/40 transition-all"
              >
                <LinkedInIcon size={18} />
                Connect on LinkedIn
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
