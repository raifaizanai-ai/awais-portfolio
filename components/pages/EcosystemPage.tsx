'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Search, Target, Link2, FileText, Globe, Smartphone,
  Zap, ArrowRight, CheckCircle2, BarChart3
} from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';
import { RadialOrbitalTimeline } from '@/components/ui/radial-timeline';

const EcosystemOrbit = dynamic(
  () => import('@/components/3d/EcosystemOrbit').then((m) => m.EcosystemOrbit),
  { ssr: false, loading: () => <div className="w-full h-full" /> }
);

const services = [
  {
    icon: Search,
    title: 'SEO Strategy & Services',
    color: '#10b981',
    desc: 'Get to page 1 and stay there. Covers technical audits, on-page optimization, content architecture, and Core Web Vitals — built around how your customers actually search.',
    features: ['Technical SEO Audits', 'Keyword Research & Mapping', 'On-Page Optimization', 'Core Web Vitals', 'Schema Markup', 'Competitor Gap Analysis'],
    cta: 'Get a Free SEO Audit',
  },
  {
    icon: Target,
    title: 'Outreach Campaigns',
    color: '#06b6d4',
    desc: 'Reach the right publishers at scale. Personalized, value-first email campaigns that consistently hit 40%+ response rates — while most agencies average 5%.',
    features: ['Publisher Prospecting', 'Personalized Email Sequences', 'Follow-Up Automation', 'CRM Management', 'Response Rate Optimization', 'Campaign Analytics'],
    cta: 'Launch an Outreach Campaign',
  },
  {
    icon: Link2,
    title: 'Link Building Services',
    color: '#f59e0b',
    desc: 'Earn backlinks that actually move your domain rating — from real editorial sites, not link farms. Every link is niche-relevant, vetted, and built to last through algorithm updates.',
    features: ['DR 50+ Placements', 'Niche Relevant Links', 'Editorial Backlinks', 'Digital PR Links', 'Resource Page Links', 'Broken Link Building'],
    cta: 'Start Building Authority',
  },
  {
    icon: FileText,
    title: 'Guest Posting Services',
    color: '#10b981',
    desc: 'Get placed on authority blogs your audience already reads. Build brand credibility, earn editorial backlinks, and drive referral traffic — all from one article.',
    features: ['Authority Blog Outreach', 'Content Strategy', 'Article Writing', 'Editorial Compliance', 'Traffic & DR Verification', 'Niche Relevance Checks'],
    cta: 'Get Guest Post Placements',
  },
  {
    icon: Globe,
    title: 'Web Monetization',
    color: '#06b6d4',
    desc: 'Stop leaving ad revenue on the table. We turn your existing traffic into multiple income streams — ad networks, affiliate programs, and direct brand sponsorships.',
    features: ['Ad Setup (AdSense, Ezoic)', 'Mediavine / AdThrive Prep', 'Affiliate Funnel Building', 'RPM & eCPM Optimization', 'Sponsored Content Sales', 'Revenue Reporting'],
    cta: 'Monetize Your Traffic',
  },
  {
    icon: Smartphone,
    title: 'App Monetization',
    color: '#f59e0b',
    desc: 'Increase revenue per user without spending more on acquisition. Smarter in-app ad placement, better subscription conversion, and ASO-driven organic growth.',
    features: ['In-App Ad Restructuring', 'Subscription Flow Design', 'ASO Strategy', 'User Retention Optimization', 'Ad Fill Rate Improvement', 'Revenue Reporting'],
    cta: 'Grow App Revenue',
  },
  {
    icon: BarChart3,
    title: 'Growth Analytics',
    color: '#10b981',
    desc: 'Know exactly what\'s working and what isn\'t. Custom SEO dashboards, competitor tracking, and monthly reporting so every decision is backed by real data.',
    features: ['Google Search Console Setup', 'Ahrefs / SEMrush Dashboards', 'Competitor Monitoring', 'Rank Tracking', 'Traffic Attribution', 'Monthly Reporting'],
    cta: 'Set Up Your Dashboard',
  },
  {
    icon: Zap,
    title: 'Growth Roar SEO Department',
    color: '#06b6d4',
    desc: 'As Head of SEO at Growth Roar, Awais leads a full SEO department delivering measurable organic growth for a diverse portfolio of clients across industries.',
    features: ['Department Leadership', 'Multi-Client Management', 'Team Training & SOPs', 'SEO Strategy Development', 'Process Systemization', 'KPI & ROI Tracking'],
    cta: 'Learn About Growth Roar',
  },
];

export function EcosystemPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none fixed" />

      {/* 3D Orbit Banner — desktop only */}
      <div className="hidden md:block relative h-[340px] mb-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/4 to-transparent pointer-events-none" />
        <EcosystemOrbit />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050810] to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#050810] to-transparent pointer-events-none" />
      </div>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 text-center">
        <FadeIn>
          <span
            className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
            style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            Full Service Ecosystem
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1
            className="text-4xl sm:text-6xl font-bold mt-4 mb-6"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            The Complete <span className="gradient-text">SEO Ecosystem</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto leading-relaxed">
            Every service works independently or as a connected system — for brands, publishers,
            SaaS companies, and app owners who want compounding authority, rankings, and real revenue.
          </p>
        </FadeIn>
      </div>

      {/* Interactive radial timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center mb-10">
          <FadeIn>
            <span className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
              Interactive Overview
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-2xl sm:text-3xl font-bold mt-3"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Explore the <span className="gradient-text">Growth Ecosystem</span>
            </h2>
          </FadeIn>
        </div>
        <RadialOrbitalTimeline
          className="justify-center"
          items={[
            { id: 1, label: 'SEO', icon: '🔍', color: '#10b981', description: 'End-to-end on-page, off-page and technical SEO strategy for sustainable rankings.', details: ['Technical Audits', 'Keyword Mapping', 'On-Page Optimization', 'Core Web Vitals'] },
            { id: 2, label: 'Outreach', icon: '📧', color: '#06b6d4', description: 'High-response outreach campaigns connecting your brand with top publishers.', details: ['Publisher Prospecting', 'Email Sequences', 'Follow-Up Automation', '40%+ Response Rate'] },
            { id: 3, label: 'Links', icon: '🔗', color: '#f59e0b', description: 'White-hat backlinks from DR 50+ niche-relevant domains.', details: ['DR 50+ Placements', 'Editorial Links', 'Digital PR', 'Broken Link Building'] },
            { id: 4, label: 'Content', icon: '✍️', color: '#a78bfa', description: 'SEO-driven content strategy that ranks and converts.', details: ['Content Clusters', 'Guest Posts', 'Authority Articles', 'Content Calendars'] },
            { id: 5, label: 'Monetize', icon: '💰', color: '#10b981', description: 'Turn organic traffic into sustainable revenue streams.', details: ['Ad Networks', 'Affiliate Programs', 'Sponsored Content', 'RPM Optimization'] },
            { id: 6, label: 'Analytics', icon: '📊', color: '#06b6d4', description: 'Data dashboards and competitor tracking to accelerate growth decisions.', details: ['GSC Dashboards', 'Ahrefs / SEMrush', 'Rank Tracking', 'Monthly Reports'] },
          ]}
        />
      </section>

      {/* Services grid */}
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(({ icon: Icon, title, color, desc, features, cta }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-8 border border-white/8 hover:border-white/15 transition-all group animated-border"
          >
            <div className="flex items-start gap-5 mb-6">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: `${color}15` }}
              >
                <Icon size={26} style={{ color }} />
              </div>
              <div>
                <h3
                  className="text-xl font-bold text-white mb-1"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {title}
                </h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed">{desc}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-6">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle2 size={13} style={{ color }} className="shrink-0" />
                  <span className="text-xs text-[#6b7280]">{f}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              style={{ color }}
            >
              {cta}
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <FadeIn className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 text-center">
        <div className="glass rounded-3xl p-10 border border-[#10b981]/20">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Not Sure Which Service You Need?
          </h2>
          <p className="text-[#9ca3af] mb-6">
            Tell Awais where you are and what you&apos;re trying to achieve. He&apos;ll recommend
            the right starting point — honestly, not based on what costs more.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:shadow-xl hover:shadow-[#10b981]/30 transition-all hover:scale-[1.02]"
          >
            Contact Awais
            <ArrowRight size={18} />
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
