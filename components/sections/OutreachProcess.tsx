'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Search, UserCheck, Send, BarChart3, Repeat } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const process = [
  { icon: Search, title: 'Find the Right Targets', desc: 'We research publishers your audience actually reads — real traffic, real editorial standards, and DR ratings that translate into actual authority.', color: '#10b981' },
  { icon: Mail, title: 'Personalized, Not Blasted', desc: 'Every email is written for one person. No spray-and-pray. That\'s how we consistently hit 40%+ reply rates while the industry averages 5%.', color: '#06b6d4' },
  { icon: UserCheck, title: 'Build Real Relationships', desc: 'Good links come from trust. We invest in publisher relationships that lead to repeated placements over months — not one-off requests.', color: '#f59e0b' },
  { icon: Send, title: 'Contextual Link Placement', desc: 'Every link lives inside a real article on a real site. No footer links, no sidebar widgets, no link directories — editorial placements only.', color: '#10b981' },
  { icon: BarChart3, title: 'Vet Every Domain', desc: 'Before a single email goes out, every domain is checked for DR, organic traffic, spam score, and niche relevance. No surprises, no junk.', color: '#06b6d4' },
  { icon: Repeat, title: 'Turn It Into a System', desc: 'What works gets documented and scaled. By month 3, the outreach pipeline is faster and cheaper than month 1 — and it keeps compounding.', color: '#f59e0b' },
];

export function OutreachProcess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-6">
            <FadeIn>
              <span
                className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                Outreach & Link Building
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                The Link Building Process That{' '}
                <span className="gradient-text">Actually Works</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-[#9ca3af] leading-relaxed">
                Every backlink is vetted, contextual, and built to compound your domain authority
                over time. No PBNs, no link mills, no shortcuts that get penalized six months later.
              </p>
            </FadeIn>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { val: '45%', label: 'Avg Response Rate' },
                { val: 'DR 50+', label: 'Avg Domain Rating' },
                { val: '72h', label: 'Avg Reply Time' },
              ].map(({ val, label }) => (
                <FadeIn key={label}>
                  <div className="text-center glass rounded-xl p-4 border border-white/8">
                    <p
                      className="text-xl font-bold gradient-text-static"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      {val}
                    </p>
                    <p className="text-xs text-[#6b7280] mt-1">{label}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right — Process steps */}
          <div className="space-y-3">
            {process.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-4 glass rounded-xl p-4 border border-white/8 hover:border-white/15 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: `${color}15` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">{title}</h4>
                  <p className="text-xs text-[#6b7280] leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
