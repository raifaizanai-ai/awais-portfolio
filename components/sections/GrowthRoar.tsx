'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Users, Globe, Award } from 'lucide-react';
import { SplitReveal, RevealBlock } from '@/components/ui/SplitReveal';

const roles = [
  { icon: Award, title: 'Head of SEO Department', desc: 'Responsible for rankings, backlinks, and organic revenue across every client. From strategy to delivery — it flows through systems Awais designed.' },
  { icon: Users, title: 'Outreach Manager', desc: 'Running large-scale link acquisition pipelines that secure DR 50+ editorial links across dozens of niches simultaneously — month after month.' },
  { icon: Globe, title: 'Built the Department', desc: 'Grew the SEO team from zero — hiring, training, and writing the SOPs they use daily. The team operates with speed because the process is airtight.' },
  { icon: Zap, title: 'Growth Strategist', desc: 'Architecting SEO-led growth systems for Growth Roar\'s client portfolio across SaaS, media, e-commerce, fintech, and B2B industries.' },
];

export function GrowthRoar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-3xl border border-white/8 overflow-hidden"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
        >
          {/* Header strip */}
          <div className="bg-gradient-to-r from-[#10b981]/10 via-[#06b6d4]/10 to-[#f59e0b]/10 border-b border-white/8 px-8 py-6 flex items-center gap-4">
            <motion.div
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}
            >
              <Zap size={22} className="text-white" />
            </motion.div>
            <div>
              <h3
                className="text-xl font-bold text-white"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Growth Roar
              </h3>
              <p className="text-sm text-[#6b7280]">Digital Growth Agency</p>
            </div>
            <div className="ml-auto hidden sm:block">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/20 border-pulse"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                Currently Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left */}
            <div className="p-8 border-r border-white/8">
              <RevealBlock delay={0.1}>
                <span
                  className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  My Role
                </span>
              </RevealBlock>

              <h2
                className="text-2xl sm:text-3xl font-bold mt-3 mb-4"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                <SplitReveal delay={0.2} stagger={0.05}>
                  Building the SEO Engine Behind Growth Roar
                </SplitReveal>
              </h2>

              <RevealBlock delay={0.55}>
                <p className="text-[#9ca3af] leading-relaxed">
                  At Growth Roar, Awais is both the strategic mind and the operational engine
                  behind the SEO department. He built it from scratch — the team, the tools,
                  the SOPs — and now drives measurable organic growth for a diverse portfolio
                  of clients across industries and markets.
                </p>
              </RevealBlock>

              <div className="mt-6 space-y-3">
                {['SEO Strategy & Execution', 'Team Leadership & Training', 'Client Success & Reporting', 'Process Systemization & SOPs'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" style={{ boxShadow: '0 0 6px rgba(16,185,129,0.7)' }} />
                    <span className="text-sm text-[#9ca3af]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
              {roles.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.55, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3, borderColor: 'rgba(16,185,129,0.25)' }}
                  className="p-4 rounded-xl bg-white/3 border border-white/5 transition-colors cursor-default"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#10b981]/10 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-[#10b981]" />
                  </div>
                  <p className="text-sm font-semibold text-white mb-1">{title}</p>
                  <p className="text-xs text-[#6b7280] leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
