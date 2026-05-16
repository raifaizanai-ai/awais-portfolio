'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorState = 'default' | 'button' | 'card' | 'link' | 'text';

export function CustomCursor() {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<CursorState>('default');
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Dot — near-instant
  const dotX = useSpring(mouseX, { stiffness: 700, damping: 50 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 50 });

  // Ring — trailing
  const ringX = useSpring(mouseX, { stiffness: 130, damping: 24 });
  const ringY = useSpring(mouseY, { stiffness: 130, damping: 24 });

  // Aura — slowest
  const auraX = useSpring(mouseX, { stiffness: 55, damping: 18 });
  const auraY = useSpring(mouseY, { stiffness: 55, damping: 18 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setReady(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const getState = (el: Element): CursorState => {
      if (el.closest('button, [role="button"]')) return 'button';
      if (el.closest('a')) return 'link';
      if (el.closest('[data-cursor="card"]')) return 'card';
      if (el.closest('p, h1, h2, h3, h4, h5, h6')) return 'text';
      return 'default';
    };

    const onOver = (e: MouseEvent) => {
      setState(getState(e.target as Element));
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, [mouseX, mouseY]);

  if (!ready) return null;

  const ringSize = state === 'button' ? 52 : state === 'card' ? 64 : state === 'link' ? 38 : 28;
  const dotSize = state === 'button' ? 6 : state === 'card' ? 4 : 5;
  const ringColor =
    state === 'button'
      ? 'rgba(16,185,129,0.9)'
      : state === 'card'
        ? 'rgba(6,182,212,0.8)'
        : state === 'link'
          ? 'rgba(245,158,11,0.8)'
          : 'rgba(16,185,129,0.45)';
  const dotColor =
    state === 'link' ? '#f59e0b' : state === 'card' ? '#06b6d4' : '#10b981';

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed pointer-events-none z-[10001] rounded-full"
        style={{
          left: dotX,
          top: dotY,
          x: '-50%',
          y: '-50%',
          width: dotSize,
          height: dotSize,
          background: dotColor,
          boxShadow: `0 0 10px ${dotColor}`,
          transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease, box-shadow 0.2s ease',
        }}
      />

      {/* Ring */}
      <motion.div
        className="fixed pointer-events-none z-[10000] rounded-full border"
        style={{
          left: ringX,
          top: ringY,
          x: '-50%',
          y: '-50%',
          width: ringSize,
          height: ringSize,
          borderColor: ringColor,
          boxShadow:
            state === 'button'
              ? `0 0 18px rgba(16,185,129,0.4), inset 0 0 12px rgba(16,185,129,0.06)`
              : state === 'card'
                ? `0 0 20px rgba(6,182,212,0.35)`
                : 'none',
          transition:
            'width 0.28s cubic-bezier(0.23,1,0.32,1), height 0.28s cubic-bezier(0.23,1,0.32,1), border-color 0.2s ease, box-shadow 0.2s ease',
          mixBlendMode: state === 'button' ? 'normal' : 'normal',
        }}
      >
        {/* "VIEW" label for cards */}
        {state === 'card' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute inset-0 flex items-center justify-center text-[8px] font-bold tracking-[0.2em] text-[#06b6d4] uppercase"
            style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            VIEW
          </motion.span>
        )}
      </motion.div>

      {/* Aura glow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          left: auraX,
          top: auraY,
          x: '-50%',
          y: '-50%',
          width: state === 'card' ? 140 : 90,
          height: state === 'card' ? 140 : 90,
          background:
            state === 'card'
              ? 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)'
              : state === 'button'
                ? 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
          transition: 'width 0.4s ease, height 0.4s ease, background 0.3s ease',
        }}
      />
    </>
  );
}
