'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LETTERS = ['A', 'W', 'A', 'I', 'S'];

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const inc = Math.random() * 16 + 5;
        const next = Math.min(p + inc, 100);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 900);
        }
        return next;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050810] overflow-hidden"
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.05 },
          }}
        >
          {/* Grid */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Ambient orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />

          <div className="relative flex flex-col items-center gap-9">
            {/* Big letters */}
            <div className="flex items-end gap-1.5 sm:gap-3">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 80, rotateX: -70 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-[4rem] sm:text-[7rem] font-black leading-none shimmer-text"
                  style={{
                    fontFamily: 'var(--font-space-grotesk)',
                    transformPerspective: '800px',
                    display: 'inline-block',
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Separator + tagline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7 }}
              className="flex items-center gap-3"
            >
              <div className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[#10b981]/50" />
              <span
                className="text-[10px] tracking-[0.45em] text-[#4b5563] uppercase"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                SEO &amp; Outreach Expert
              </span>
              <div className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[#10b981]/50" />
            </motion.div>

            {/* Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="w-56 space-y-2"
            >
              <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-100 ease-out"
                  style={{
                    width: `${Math.min(progress, 100)}%`,
                    background: 'linear-gradient(90deg, #10b981, #06b6d4)',
                    boxShadow: '0 0 8px rgba(16,185,129,0.7)',
                  }}
                />
              </div>
              <div className="flex justify-between">
                <span
                  className="text-[9px] text-[#374151] tracking-[0.3em] uppercase"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  Initializing
                </span>
                <span
                  className="text-[10px] text-[#10b981]"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
                >
                  {Math.min(Math.round(progress), 100)}%
                </span>
              </div>
            </motion.div>
          </div>

          {/* Bottom badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="absolute bottom-8 flex items-center gap-2"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
            </span>
            <span
              className="text-[9px] text-[#1f2937] tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Growth Roar · Head of SEO
            </span>
          </motion.div>

          {/* Corner grid accents */}
          <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-[#10b981]/25" />
          <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-[#10b981]/25" />
          <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-[#10b981]/25" />
          <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-[#10b981]/25" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
