'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';
import React from 'react';

function useHeaderTransform(scrollYProgress: MotionValue<number>) {
  const rotate = useTransform(scrollYProgress, [0, 0.2], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  return { rotate, scale, translate };
}

function useCardTransform(scrollYProgress: MotionValue<number>) {
  const rotate = useTransform(scrollYProgress, [0.1, 0.7], [15, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.7], [0.96, 1]);
  return { rotate, scale };
}

export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const header = useHeaderTransform(scrollYProgress);
  const card = useCardTransform(scrollYProgress);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center relative"
      style={{ height: '80rem' }}
    >
      <div className="w-full relative" style={{ padding: '20px 0', maxWidth: '80rem' }}>
        <motion.div
          style={{ translateY: header.translate, rotate: header.rotate, scale: header.scale }}
          className="max-w-5xl mx-auto text-center mb-10"
        >
          {titleComponent}
        </motion.div>

        <motion.div
          style={{ rotate: card.rotate, scale: card.scale }}
          className="max-w-5xl mx-auto h-[36rem] md:h-[44rem] overflow-hidden rounded-3xl shadow-2xl border border-white/10"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
