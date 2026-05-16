'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const posts = [
  {
    cat: 'SEO Strategy',
    catColor: '#10b981',
    title: 'How to Build a Topical Authority Site That Ranks in 2025',
    desc: 'A step-by-step guide to building content clusters and topical maps that dominate search and compound organic traffic over time.',
    time: '8 min read',
    num: '01',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.25) 0%, rgba(6,182,212,0.12) 100%)',
    slug: '#',
  },
  {
    cat: 'Link Building',
    catColor: '#06b6d4',
    title: 'The Complete Outreach Template System That Gets 40%+ Response Rates',
    desc: 'Real email templates, follow-up sequences, and personalization frameworks used in live campaigns.',
    time: '12 min read',
    num: '02',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.25) 0%, rgba(167,139,250,0.12) 100%)',
    slug: '#',
  },
  {
    cat: 'Monetization',
    catColor: '#f59e0b',
    title: 'Web Monetization Playbook: From $0 to $10K/Month With SEO Traffic',
    desc: 'Combining ad networks, affiliate programs, and sponsored content to build multiple revenue streams from organic visitors.',
    time: '10 min read',
    num: '03',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.25) 0%, rgba(16,185,129,0.12) 100%)',
    slug: '#',
  },
];

export function BlogPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div className="space-y-3">
            <FadeIn>
              <span
                className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                Blog & Insights
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                SEO Insights &amp; <span className="gradient-text">Growth Playbooks</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn className="shrink-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-premium border border-white/10 text-sm text-[#9ca3af] hover:text-white hover:border-[#10b981]/35 transition-all"
            >
              View All Articles
              <ArrowRight size={15} />
            </Link>
          </FadeIn>
        </div>

        {/* Featured layout: large left + two stacked right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Featured post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 group"
          >
            <Link href={posts[0].slug} className="block h-full">
              <div className="glass-premium rounded-3xl overflow-hidden border border-white/8 hover:border-[#10b981]/30 transition-all duration-500 h-full flex flex-col animated-border">
                {/* Thumbnail */}
                <div
                  className="h-48 sm:h-64 relative overflow-hidden"
                  style={{ background: posts[0].gradient }}
                >
                  {/* Abstract visual */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-[7rem] font-black opacity-10 select-none"
                      style={{ color: posts[0].catColor, fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      {posts[0].num}
                    </span>
                  </div>
                  {/* Orb */}
                  <div
                    className="absolute top-6 right-8 w-24 h-24 rounded-full blur-2xl opacity-40"
                    style={{ background: posts[0].catColor }}
                  />
                  <div
                    className="absolute bottom-4 left-6 w-16 h-16 rounded-full blur-xl opacity-30"
                    style={{ background: '#06b6d4' }}
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="tag-pill border"
                      style={{
                        background: `${posts[0].catColor}22`,
                        borderColor: `${posts[0].catColor}40`,
                        color: posts[0].catColor,
                      }}
                    >
                      {posts[0].cat}
                    </span>
                  </div>
                  {/* Read time */}
                  <div className="absolute bottom-4 right-4">
                    <span className="flex items-center gap-1 text-[10px] text-white/50 font-medium bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <Clock size={10} />
                      {posts[0].time}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3
                    className="text-xl font-bold text-white mb-3 group-hover:text-[#10b981] transition-colors leading-snug"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {posts[0].title}
                  </h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed flex-1">{posts[0].desc}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-[#10b981] group-hover:gap-2.5 transition-all">
                    Read Article
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Two side posts */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {posts.slice(1).map(({ cat, catColor, title, desc, time, num, gradient, slug }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.12 + i * 0.1 }}
                className="flex-1 group"
              >
                <Link href={slug} className="block h-full">
                  <div className="glass-premium rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-all duration-400 h-full flex flex-col animated-border">
                    {/* Compact thumbnail */}
                    <div
                      className="h-28 relative overflow-hidden"
                      style={{ background: gradient }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="text-[5rem] font-black opacity-10 select-none"
                          style={{ color: catColor, fontFamily: 'var(--font-space-grotesk)' }}
                        >
                          {num}
                        </span>
                      </div>
                      <div
                        className="absolute top-3 right-6 w-16 h-16 rounded-full blur-2xl opacity-35"
                        style={{ background: catColor }}
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className="tag-pill border"
                          style={{
                            background: `${catColor}22`,
                            borderColor: `${catColor}40`,
                            color: catColor,
                          }}
                        >
                          {cat}
                        </span>
                      </div>
                      <div className="absolute bottom-2 right-3">
                        <span className="flex items-center gap-1 text-[9px] text-white/50 font-medium bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full">
                          <Clock size={8} />
                          {time}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3
                        className="text-sm font-semibold text-white mb-1.5 group-hover:text-[#10b981] transition-colors leading-snug"
                        style={{ fontFamily: 'var(--font-space-grotesk)' }}
                      >
                        {title}
                      </h3>
                      <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-2 flex-1">{desc}</p>
                      <div className="mt-3 flex items-center gap-1 text-xs text-[#10b981] opacity-0 group-hover:opacity-100 transition-opacity">
                        Read Article
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
