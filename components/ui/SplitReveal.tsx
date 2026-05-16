'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, Fragment } from 'react';

interface SplitRevealProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  skew?: boolean;
}

/**
 * Splits text into words and reveals each from behind an overflow:hidden mask.
 * Signature animation of Salo.uk / Aerukart-tier portfolios.
 */
export function SplitReveal({
  children,
  as = 'span',
  className = '',
  delay = 0,
  stagger = 0.05,
  skew = true,
}: SplitRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  const prefersReduced = useReducedMotion();
  const words = children.split(' ');
  const Tag = as as 'span';

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={prefersReduced ? { opacity: 0 } : { y: '115%', ...(skew ? { skewX: 8, skewY: 1 } : {}) }}
              animate={inView ? (prefersReduced ? { opacity: 1 } : { y: 0, skewX: 0, skewY: 0 }) : {}}
              transition={{
                duration: prefersReduced ? 0.3 : 0.85,
                delay: prefersReduced ? delay : delay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Simpler clip-path curtain reveal for complex/styled content */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-5%' });
  const prefersReduced = useReducedMotion();

  const initial = prefersReduced
    ? { opacity: 0 }
    : direction === 'up'
      ? { y: 40, opacity: 0, filter: 'blur(4px)' }
      : direction === 'left'
        ? { x: -40, opacity: 0, filter: 'blur(4px)' }
        : { x: 40, opacity: 0, filter: 'blur(4px)' };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={inView ? { y: 0, x: 0, opacity: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: prefersReduced ? 0.2 : 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
