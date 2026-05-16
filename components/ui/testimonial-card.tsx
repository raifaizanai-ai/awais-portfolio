'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type TestimonialCardProps = {
  name: string;
  role: string;
  company?: string;
  content: string;
  accentColor?: string;
  delay?: number;
  className?: string;
};

export function TestimonialCard({
  name,
  role,
  company,
  content,
  accentColor = '#10b981',
  delay = 0,
  className,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        'relative rounded-2xl p-6 border border-white/8 group cursor-default overflow-hidden card-shine',
        className
      )}
      style={{
        background: 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-6 right-6 h-[1px] opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />

      {/* Quote mark */}
      <div
        className="text-5xl font-serif leading-none mb-4 opacity-30"
        style={{ color: accentColor, fontFamily: 'Georgia, serif' }}
      >
        &ldquo;
      </div>

      <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">{content}</p>

      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{
            background: `linear-gradient(135deg, ${accentColor}33, ${accentColor}15)`,
            border: `1px solid ${accentColor}40`,
            color: accentColor,
          }}
        >
          {name[0]}
        </div>
        <div>
          <p className="text-sm font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            {name}
          </p>
          <p className="text-xs text-[#6b7280]">
            {role}{company ? ` · ${company}` : ''}
          </p>
        </div>
      </div>

      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 30px ${accentColor}10, 0 0 0 1px ${accentColor}20` }}
      />
    </motion.div>
  );
}
