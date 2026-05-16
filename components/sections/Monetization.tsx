'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Smartphone, DollarSign, TrendingUp, Users, Zap } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const webItems = [
  { icon: DollarSign, label: 'Ad Network Optimization', desc: 'Most publishers leave 40–60% of ad revenue on the table. We configure and optimize AdSense, Ezoic, Mediavine, and direct deals to maximize RPM on the traffic you already have.' },
  { icon: TrendingUp, label: 'Affiliate Revenue Funnels', desc: 'Not just slapping affiliate links on pages. We match the right program to the right content intent, then build funnels that convert readers into buyers — consistently.' },
  { icon: Users, label: 'Sponsored Content & Brand Deals', desc: 'Direct brand partnerships pay 3–10× more than ad networks. We help you pitch, package, and close sponsorship deals with brands that want your audience.' },
];

const appItems = [
  { icon: Smartphone, label: 'In-App Ad Restructuring', desc: 'Better ad placement means higher fill rates and higher eCPM. We audit and rebuild your ad units — without hurting the user experience or retention numbers.' },
  { icon: DollarSign, label: 'Subscription Conversion Design', desc: 'Most apps\' free-to-paid conversion is broken. We redesign the paywall, trial flow, and upgrade prompts to dramatically increase the percentage of users who pay.' },
  { icon: Zap, label: 'ASO & Organic App Growth', desc: 'Get downloads without paying per install. App Store Optimization plus content-led SEO strategy that drives consistent organic discovery — in search and in stores.' },
];

export function Monetization() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#06b6d4]/5 via-transparent to-[#10b981]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Monetization Systems
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Your Traffic Is Worth <span className="gradient-text">More Than You Think</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-xl mx-auto">
              Getting traffic is only half the job. Awais builds web and app monetization
              systems that turn the visitors you already have into sustainable, growing income —
              without needing more traffic first.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Web Monetization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8 border border-white/8 hover:border-[#10b981]/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#10b981]/15 flex items-center justify-center">
                <Globe size={24} className="text-[#10b981]" />
              </div>
              <div>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  Web Monetization
                </h3>
                <p className="text-xs text-[#6b7280]">For blogs, publishers, media sites & website owners</p>
              </div>
            </div>
            <div className="space-y-4">
              {webItems.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#10b981]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{label}</p>
                    <p className="text-xs text-[#6b7280]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* App Monetization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8 border border-white/8 hover:border-[#06b6d4]/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#06b6d4]/15 flex items-center justify-center">
                <Smartphone size={24} className="text-[#06b6d4]" />
              </div>
              <div>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  App Monetization
                </h3>
                <p className="text-xs text-[#6b7280]">For mobile apps, SaaS products & digital tools</p>
              </div>
            </div>
            <div className="space-y-4">
              {appItems.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#06b6d4]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{label}</p>
                    <p className="text-xs text-[#6b7280]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
