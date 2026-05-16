'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag, ArrowRight, Search } from 'lucide-react';
import { FadeIn } from '@/components/ui/AnimatedText';

const categories = ['All', 'SEO Strategy', 'Outreach', 'Link Building', 'Guest Posting', 'Monetization', 'Growth Case Studies'];

const posts = [
  {
    cat: 'SEO Strategy',
    catColor: '#10b981',
    title: 'How to Build a Topical Authority Site That Ranks in 2025',
    desc: 'A step-by-step guide to building content clusters and topical maps that dominate search results across your entire niche.',
    time: '8 min read',
    date: 'May 2025',
    featured: true,
  },
  {
    cat: 'Link Building',
    catColor: '#06b6d4',
    title: 'The Complete Outreach Template System That Gets 40%+ Response Rates',
    desc: 'Real email templates, follow-up sequences, and personalization frameworks used in live campaigns at scale.',
    time: '12 min read',
    date: 'Apr 2025',
    featured: true,
  },
  {
    cat: 'Monetization',
    catColor: '#f59e0b',
    title: 'Web Monetization Playbook: From $0 to $10K/Month With SEO Traffic',
    desc: 'Combining ad networks, affiliate programs, and sponsored content to build multiple revenue streams from organic traffic.',
    time: '10 min read',
    date: 'Apr 2025',
    featured: true,
  },
  {
    cat: 'Outreach',
    catColor: '#10b981',
    title: 'Cold Email Copywriting for Link Building: The Psychology Behind High Opens',
    desc: 'Understanding what makes a publisher open, read, and respond to your link request emails — with real examples.',
    time: '7 min read',
    date: 'Mar 2025',
    featured: false,
  },
  {
    cat: 'Guest Posting',
    catColor: '#06b6d4',
    title: '50 Guest Posting Sites With DR 50+ Accepting Pitches in 2025',
    desc: 'A curated, verified list of high-authority sites actively accepting guest post submissions across key niches.',
    time: '6 min read',
    date: 'Mar 2025',
    featured: false,
  },
  {
    cat: 'SEO Strategy',
    catColor: '#10b981',
    title: 'Technical SEO in 2025: The Checklist That Actually Moves the Needle',
    desc: 'Beyond the basics — the technical SEO factors that actually impact rankings today, with implementation guides.',
    time: '15 min read',
    date: 'Feb 2025',
    featured: false,
  },
  {
    cat: 'Growth Case Studies',
    catColor: '#f59e0b',
    title: 'Case Study: 0 to 120K Monthly Organic Visitors in 11 Months',
    desc: 'A full breakdown of the SEO and outreach strategy that drove 120K monthly visitors to a brand-new affiliate website.',
    time: '14 min read',
    date: 'Feb 2025',
    featured: false,
  },
  {
    cat: 'Monetization',
    catColor: '#f59e0b',
    title: 'App Monetization Strategy: Doubling Revenue Without More Downloads',
    desc: 'How smart in-app ad placement, subscription tiers, and UX changes can dramatically improve ARPU.',
    time: '9 min read',
    date: 'Jan 2025',
    featured: false,
  },
  {
    cat: 'Link Building',
    catColor: '#06b6d4',
    title: 'The Skyscraper Technique 2.0: Why the Original Stopped Working',
    desc: 'An honest look at why classic skyscraper link building fails now and what modern high-authority link campaigns look like.',
    time: '11 min read',
    date: 'Jan 2025',
    featured: false,
  },
];

export function BlogPage() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = posts.filter((p) => {
    const matchCat = active === 'All' || p.cat === active;
    const matchQ = !query || p.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none fixed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Insights & Playbooks
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1
              className="text-4xl sm:text-5xl font-bold mt-4 mb-4"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              SEO & Growth <span className="gradient-text">Blog</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-xl mx-auto">
              Real strategies, case studies, and templates from years of SEO and outreach work.
            </p>
          </FadeIn>
        </div>

        {/* Search + Filter */}
        <FadeIn delay={0.3} className="mb-10 space-y-4">
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7280]" />
            <input
              type="search"
              aria-label="Search articles"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#10b981]/50 text-sm"
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? 'bg-[#10b981] text-white'
                    : 'glass border border-white/10 text-[#9ca3af] hover:text-white hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={active + query}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Featured */}
            {featured.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {featured.map((post) => (
                  <BlogCard key={post.title} post={post} featured />
                ))}
              </div>
            )}

            {/* Rest */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <BlogCard key={post.title} post={post} featured={false} />
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-20 text-[#6b7280]">
                No articles found. Try a different search or category.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function BlogCard({ post, featured }: { post: typeof posts[0]; featured: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="glass rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-all group animated-border flex flex-col"
    >
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${post.catColor}, transparent)` }}
      />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-4">
          <span
            className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
            style={{
              background: `${post.catColor}15`,
              color: post.catColor,
              fontFamily: 'var(--font-jetbrains-mono)',
            }}
          >
            <Tag size={10} />
            {post.cat}
          </span>
          <span className="flex items-center gap-1 text-xs text-[#6b7280]">
            <Clock size={10} />
            <time>{post.time}</time>
          </span>
        </div>
        <h3
          className="text-base font-semibold text-white mb-2 group-hover:text-[#10b981] transition-colors leading-snug"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {post.title}
        </h3>
        <p className="text-sm text-[#6b7280] leading-relaxed flex-1">{post.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <time
            className="text-xs text-[#6b7280]"
            style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            {post.date}
          </time>
          <span className="flex items-center gap-1 text-sm text-[#10b981] opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
            Read
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
