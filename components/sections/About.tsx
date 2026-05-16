'use client';

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, MouseEvent } from 'react';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';
import { SplitReveal, RevealBlock } from '@/components/ui/SplitReveal';

const highlights = [
  { icon: Award, label: 'Head of SEO', desc: 'Leading a full SEO department across multiple client industries at Growth Roar' },
  { icon: Users, label: 'Outreach Manager', desc: 'Achieving 40%+ reply rates across large-scale publisher outreach pipelines' },
  { icon: Globe, label: 'Link Building', desc: 'DR 50+ dofollow links from real, niche-relevant editorial sites' },
  { icon: TrendingUp, label: 'Monetization', desc: 'Building multiple revenue streams from the same traffic — ads, affiliates, and deals' },
];

function Floating3DCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 });
  const shadowX = useTransform(springY, [-15, 15], ['24px', '-24px']);
  const shadowY = useTransform(springX, [-10, 10], ['-12px', '24px']);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * 22);
    rotateX.set(-y * 14);
  };
  const handleMouseLeave = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        rotateX: springX,
        rotateY: springY,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: `${shadowX.get()} ${shadowY.get()} 50px rgba(0,0,0,0.6), 0 0 40px rgba(16,185,129,0.08)`,
      }}
      initial={{ opacity: 0, x: -50, rotateY: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-3xl p-8 border border-white/10 relative overflow-hidden cursor-default select-none"
    >
      {/* Ambient glow inside */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-[#10b981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#06b6d4]/8 rounded-full blur-2xl pointer-events-none" />

      {/* Big SEO text */}
      <div
        className="text-[5.5rem] font-black gradient-text-static leading-none mb-3 select-none"
        style={{ fontFamily: 'var(--font-space-grotesk)', transform: 'translateZ(20px)' }}
      >
        SEO
      </div>
      <p
        className="text-sm text-[#6b7280] mb-7"
        style={{ fontFamily: 'var(--font-jetbrains-mono)', transform: 'translateZ(10px)' }}
      >
        // system_architect
      </p>

      {/* Skills list */}
      <div className="space-y-3" style={{ transform: 'translateZ(15px)' }}>
        {['Link Building', 'Technical SEO', 'Outreach', 'Monetization'].map((skill) => (
          <div key={skill} className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#10b981] shrink-0" style={{ boxShadow: '0 0 8px rgba(16,185,129,0.8)' }} />
            <span className="text-sm text-[#9ca3af]">{skill}</span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#10b981]/30 to-transparent" />
          </div>
        ))}
      </div>

      {/* Top floating badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-3 glass rounded-2xl px-5 py-3 border border-[#f59e0b]/30"
        style={{ transform: 'translateZ(30px)' }}
      >
        <p className="text-xs text-[#6b7280]">Growth Roar</p>
        <p className="font-bold text-[#f59e0b]">Head of SEO</p>
      </motion.div>
    </motion.div>
  );
}

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — 3D floating card */}
          <Floating3DCard />

          {/* Right — Text */}
          <div className="space-y-6">
            <RevealBlock delay={0.1}>
              <span
                className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                About Awais
              </span>
            </RevealBlock>

            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              <SplitReveal delay={0.2} stagger={0.06}>
                The SEO Architect Behind Real Digital Growth
              </SplitReveal>
            </h2>

            <RevealBlock delay={0.5}>
              <p className="text-[#9ca3af] leading-relaxed">
                Muhammad Awais Tanveer is an SEO expert and outreach manager with a track record
                of turning underperforming sites into high-authority, revenue-generating assets.
                As Head of SEO at Growth Roar, he leads the full SEO department — from
                technical strategy to link acquisition to content and monetization.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.6}>
              <p className="text-[#9ca3af] leading-relaxed">
                Whether you're a publisher trying to grow domain rating, a SaaS brand chasing
                competitive keywords, or a website owner who wants to actually make money from
                traffic — Awais builds the systems that get you there and keep delivering.
              </p>
            </RevealBlock>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {highlights.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="glass rounded-xl p-4 border border-white/8 hover:border-[#10b981]/30 transition-colors group"
                  whileHover={{ y: -3 }}
                >
                  <Icon size={18} className="text-[#10b981] mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs text-[#6b7280] mt-0.5">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
