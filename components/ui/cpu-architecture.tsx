'use client';

import { useEffect, useRef, useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type BeamProps = {
  from: [number, number];
  to: [number, number];
  color?: string;
  duration?: number;
  delay?: number;
};

function AnimatedBeam({ from, to, color = '#10b981', duration = 2, delay = 0 }: BeamProps) {
  const id = useId();
  const length = Math.sqrt((to[0] - from[0]) ** 2 + (to[1] - from[1]) ** 2);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="50%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Static path */}
      <line
        x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}
        stroke={color} strokeOpacity="0.15" strokeWidth="1"
      />
      {/* Animated traveling beam */}
      <motion.line
        x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}
        stroke={color} strokeOpacity="0.9" strokeWidth="1.5"
        strokeDasharray={`${length * 0.2} ${length}`}
        strokeLinecap="round"
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -length * 1.2 }}
        transition={{ duration, delay, ease: 'linear', repeat: Infinity }}
      />
    </svg>
  );
}

type NodeProps = {
  label: string;
  x: number;
  y: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  delay?: number;
};

function CpuNode({ label, x, y, color = '#10b981', size = 'md', delay = 0 }: NodeProps) {
  const dims = { sm: 40, md: 56, lg: 72 }[size];
  const fontSize = { sm: 8, md: 9, lg: 10 }[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="absolute flex flex-col items-center justify-center rounded-xl text-center select-none"
      style={{
        left: x,
        top: y,
        width: dims,
        height: dims,
        transform: 'translate(-50%, -50%)',
        background: `linear-gradient(135deg, ${color}20, ${color}08)`,
        border: `1px solid ${color}40`,
        boxShadow: `0 0 16px ${color}20, inset 0 0 8px ${color}08`,
        color,
        fontSize,
        fontFamily: 'var(--font-jetbrains-mono)',
        fontWeight: 600,
        lineHeight: 1.2,
      }}
    >
      {label}
    </motion.div>
  );
}

const BEAMS: BeamProps[] = [
  { from: [200, 200], to: [100, 80],  color: '#10b981', duration: 1.8, delay: 0 },
  { from: [200, 200], to: [300, 80],  color: '#06b6d4', duration: 2.1, delay: 0.3 },
  { from: [200, 200], to: [60, 200],  color: '#10b981', duration: 2.4, delay: 0.6 },
  { from: [200, 200], to: [340, 200], color: '#06b6d4', duration: 1.9, delay: 0.1 },
  { from: [200, 200], to: [100, 320], color: '#f59e0b', duration: 2.2, delay: 0.4 },
  { from: [200, 200], to: [300, 320], color: '#a78bfa', duration: 2.0, delay: 0.2 },
  { from: [100, 80],  to: [60, 200],  color: '#10b981', duration: 2.5, delay: 0.5 },
  { from: [300, 80],  to: [340, 200], color: '#06b6d4', duration: 2.3, delay: 0.7 },
  { from: [60, 200],  to: [100, 320], color: '#10b981', duration: 2.6, delay: 0.8 },
  { from: [340, 200], to: [300, 320], color: '#06b6d4', duration: 2.1, delay: 0.3 },
];

const NODES: NodeProps[] = [
  { label: 'SEO', x: 200, y: 200, color: '#10b981', size: 'lg', delay: 0 },
  { label: 'Content', x: 100, y: 80, color: '#06b6d4', size: 'md', delay: 0.1 },
  { label: 'Links', x: 300, y: 80, color: '#f59e0b', size: 'md', delay: 0.2 },
  { label: 'Tech', x: 60, y: 200, color: '#10b981', size: 'sm', delay: 0.3 },
  { label: 'Data', x: 340, y: 200, color: '#06b6d4', size: 'sm', delay: 0.4 },
  { label: 'UX', x: 100, y: 320, color: '#a78bfa', size: 'sm', delay: 0.5 },
  { label: 'Rank', x: 300, y: 320, color: '#f59e0b', size: 'sm', delay: 0.6 },
];

export function CpuArchitecture({ className }: { className?: string }) {
  return (
    <div className={cn('relative w-[400px] h-[400px] mx-auto', className)}>
      {/* Beam layer */}
      <div className="absolute inset-0">
        {BEAMS.map((b, i) => (
          <AnimatedBeam key={i} {...b} />
        ))}
      </div>
      {/* Node layer */}
      {NODES.map((n, i) => (
        <CpuNode key={i} {...n} />
      ))}
    </div>
  );
}
