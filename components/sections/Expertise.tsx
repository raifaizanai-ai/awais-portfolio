'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Link2, FileText, Globe, Smartphone, BarChart3, Target, Zap } from 'lucide-react';
import { SplitReveal, RevealBlock } from '@/components/ui/SplitReveal';
import { TiltCard } from '@/components/ui/TiltCard';

const expertise = [
  {
    icon: Search, num: '01', title: 'SEO Strategy',
    desc: 'Get to page 1 and stay there. Technical, on-page, and off-page SEO built around your niche — not a generic checklist.',
    color: '#10b981', tags: ['Technical SEO', 'On-Page', 'Core Web Vitals'],
  },
  {
    icon: Target, num: '02', title: 'Outreach Campaigns',
    desc: 'Reach the right publishers at scale. Personalized campaigns that consistently hit 40%+ response rates when industry average is 5%.',
    color: '#06b6d4', tags: ['Email Outreach', 'PR Links', 'Relationship Building'],
  },
  {
    icon: Link2, num: '03', title: 'Link Building Services',
    desc: 'Earn backlinks that actually move your domain rating — from real DR 50+ editorial sites in your niche, not link farms.',
    color: '#f59e0b', tags: ['DR 50+', 'Niche Relevant', 'Dofollow'],
  },
  {
    icon: FileText, num: '04', title: 'Guest Posting Services',
    desc: 'Get placed on authority blogs your audience already reads. Build brand credibility and earn editorial links Google trusts.',
    color: '#10b981', tags: ['Authority Sites', 'Niche Blogs', 'Editorial Links'],
  },
  {
    icon: Globe, num: '05', title: 'Web Monetization',
    desc: 'Stop leaving money on the table. Turn existing traffic into ad revenue, affiliate income, and sponsorship deals that stack.',
    color: '#06b6d4', tags: ['Ad Networks', 'Affiliate', 'Sponsored Content'],
  },
  {
    icon: Smartphone, num: '06', title: 'App Monetization',
    desc: 'Increase revenue per user without more downloads. Smarter ad placement, better subscription flows, and ASO-driven organic growth.',
    color: '#f59e0b', tags: ['In-App Ads', 'Subscriptions', 'ASO'],
  },
  {
    icon: BarChart3, num: '07', title: 'Growth Analytics',
    desc: 'Know exactly what\'s working. SEO dashboards, competitor tracking, and monthly reporting so every decision is backed by data.',
    color: '#a78bfa', tags: ['Ahrefs', 'SEMrush', 'GSC'],
  },
  {
    icon: Zap, num: '08', title: 'SEO Systems & SOPs',
    desc: 'Build an SEO machine that runs without you. Documented processes your team executes consistently — no more guesswork.',
    color: '#10b981', tags: ['SOPs', 'Automation', 'Scalable'],
  },
];

export function Expertise() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <RevealBlock>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              What I Do
            </span>
          </RevealBlock>

          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            <SplitReveal delay={0.1}>Everything You Need to Rank, Build Authority & Monetize</SplitReveal>
          </h2>

          <RevealBlock delay={0.3}>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Eight services. One goal: grow your organic presence and turn it into predictable,
              compounding revenue — for brands, publishers, SaaS companies, and app owners.
            </p>
          </RevealBlock>
        </div>

        {/* 3D Tilt Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.map(({ icon: Icon, num, title, desc, color, tags }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard
                intensity={10}
                className="glass-premium rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-colors duration-400 h-full"
              >
                {/* Color top band */}
                <div
                  className="h-1.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${color}70, ${color}15)` }}
                />

                {/* Ghost number */}
                <div className="absolute top-3 right-3 select-none pointer-events-none">
                  <span
                    className="text-[3.5rem] font-black leading-none"
                    style={{ color, opacity: 0.07, fontFamily: 'var(--font-space-grotesk)', lineHeight: 1 }}
                  >
                    {num}
                  </span>
                </div>

                <div className="p-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>

                  <h3
                    className="text-sm font-bold mb-2 text-white"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {title}
                  </h3>

                  <p className="text-xs text-[#6b7280] leading-relaxed mb-4">{desc}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="tag-pill"
                        style={{ background: `${color}14`, color, border: `1px solid ${color}25` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
