'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { SplitReveal } from '@/components/ui/SplitReveal';

const stats = [
  { value: 500, suffix: '+', label: 'Editorial Links Built', desc: 'DR 40+ niche-relevant dofollow backlinks', color: '#10b981' },
  { value: 200, suffix: '+', label: 'Publisher Partners', desc: 'Active relationships across 50+ industries', color: '#06b6d4' },
  { value: 95, suffix: '%', label: 'Client Retention Rate', desc: 'Clients who stay and scale with Awais', color: '#f59e0b' },
  { value: 10, suffix: 'x', label: 'Avg. Traffic Lift', desc: 'Average organic traffic multiplier per client', color: '#10b981' },
  { value: 50, suffix: '+', label: 'Industries Served', desc: 'SaaS, media, e-commerce, fintech & more', color: '#06b6d4' },
  { value: 3, suffix: 'M+', label: 'Monthly Organic Reach', desc: 'Combined audience across client sites', color: '#f59e0b' },
];

function CountUp({ to, suffix, color, delay = 0 }: { to: number; suffix: string; color: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const timeout = setTimeout(() => {
      const start = Date.now();
      const duration = 2200;
      const tick = () => {
        const p = Math.min((Date.now() - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        if (ref.current) ref.current.textContent = `${Math.round(eased * to)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [inView, to, suffix, delay]);

  return (
    <span ref={ref} style={{ color }}>
      0{suffix}
    </span>
  );
}

export function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#10b981]/5 via-transparent to-[#06b6d4]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Results &amp; Impact
            </span>
          </motion.div>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            <SplitReveal delay={0.1}>Numbers That Speak for Themselves</SplitReveal>
          </h2>
        </div>

        {/* Stats — BIG numbers */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/8">
          {stats.map(({ value, suffix, label, desc, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group bg-[#050810] p-8 sm:p-10 flex flex-col items-center text-center overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse 80% 80% at 50% 50%, ${color}08, transparent)` }}
              />

              {/* Big animated number */}
              <div
                className="text-[3.5rem] sm:text-[4.5rem] xl:text-[5.5rem] font-black leading-none mb-3 relative"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                <CountUp to={value} suffix={suffix} color={color} delay={i * 0.12} />

                {/* Glow behind number */}
                <div
                  className="absolute inset-0 blur-[30px] opacity-20 -z-10"
                  style={{ background: color }}
                />
              </div>

              {/* Horizontal rule accent */}
              <div
                className="w-8 h-[2px] rounded-full mb-3 group-hover:w-12 transition-all duration-500"
                style={{ background: color }}
              />

              <p className="font-semibold text-white text-sm sm:text-base">{label}</p>
              <p className="text-xs text-[#6b7280] mt-1">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 glass rounded-2xl p-8 border border-[#10b981]/20 text-center max-w-3xl mx-auto"
        >
          <p className="text-lg text-[#9ca3af] italic leading-relaxed mb-4">
            &ldquo;Awais&rsquo;s outreach and SEO strategy took our domain rating from 18 to 62 in
            under 8 months. The link quality and communication are unmatched. Every backlink
            came from a relevant, high-authority source.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center text-xs font-black text-[#050810]">
              JW
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">James Whitfield, CEO</p>
              <p className="text-xs text-[#6b7280]">Digital Publisher · Growth Roar Client</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
