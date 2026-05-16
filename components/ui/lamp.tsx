'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

export function LampContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden w-full',
        className
      )}
    >
      {/* Lamp light cone */}
      <div className="relative flex w-full flex-1 items-center justify-center isolate">
        {/* Left beam */}
        <motion.div
          initial={{ opacity: 0.5, width: '10rem' }}
          whileInView={{ opacity: 1, width: '22rem' }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' }}
          style={{
            backgroundImage:
              'conic-gradient(from 70deg at calc(50% - 2px) calc(50% + 2px), #10b981 0deg, transparent 90deg)',
          }}
          className="absolute top-1/2 right-1/2 h-48 overflow-visible origin-top-right"
        />
        {/* Right beam */}
        <motion.div
          initial={{ opacity: 0.5, width: '10rem' }}
          whileInView={{ opacity: 1, width: '22rem' }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' }}
          style={{
            backgroundImage:
              'conic-gradient(from 290deg at calc(50% + 2px) calc(50% + 2px), transparent 0deg, #10b981 90deg)',
          }}
          className="absolute top-1/2 left-1/2 h-48 overflow-visible origin-top-left"
        />

        {/* Center glow blob */}
        <motion.div
          initial={{ width: '8rem', opacity: 0 }}
          whileInView={{ width: '16rem', opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 h-48 blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.4) 0%, rgba(6,182,212,0.15) 60%, transparent 100%)',
          }}
        />

        {/* Lamp line */}
        <motion.div
          initial={{ width: '6rem' }}
          whileInView={{ width: '18rem' }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[2px] rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, #10b981, #06b6d4, #10b981, transparent)' }}
        />

        {/* Floor glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 blur-3xl opacity-20"
          style={{ background: 'radial-gradient(ellipse at center, #10b981 0%, transparent 70%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
