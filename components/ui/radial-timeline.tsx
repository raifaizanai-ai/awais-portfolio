'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type TimelineItem = {
  id: number;
  label: string;
  icon: string;
  color: string;
  description: string;
  details: string[];
};

type RadialOrbitalTimelineProps = {
  items: TimelineItem[];
  className?: string;
};

const TAU = Math.PI * 2;

export function RadialOrbitalTimeline({ items, className }: RadialOrbitalTimelineProps) {
  const [activeId, setActiveId] = useState<number | null>(items[0]?.id ?? null);

  const getPos = useCallback(
    (index: number, total: number, radius: number) => {
      const angle = (index / total) * TAU - Math.PI / 2;
      return {
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle),
      };
    },
    []
  );

  const active = items.find((it) => it.id === activeId);

  return (
    <div className={cn('relative flex flex-col lg:flex-row items-center gap-12', className)}>
      {/* Radial dial */}
      <div className="relative w-[340px] h-[340px] shrink-0">
        {/* Orbit ring */}
        <div className="absolute inset-[30px] rounded-full border border-white/8" />
        <div className="absolute inset-[55px] rounded-full border border-white/5" />

        {/* Center hub */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-[#10b981] border border-[#10b981]/30"
          style={{ background: 'rgba(16,185,129,0.08)', fontFamily: 'var(--font-jetbrains-mono)' }}
        >
          SEO
        </div>

        {/* Items */}
        {items.map((item, i) => {
          const { x, y } = getPos(i, items.length, 130);
          const isActive = item.id === activeId;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className="absolute w-12 h-12 rounded-full flex flex-col items-center justify-center text-center cursor-pointer border transition-all duration-300 focus:outline-none"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                background: isActive ? `${item.color}20` : 'rgba(255,255,255,0.04)',
                borderColor: isActive ? `${item.color}60` : 'rgba(255,255,255,0.1)',
                boxShadow: isActive ? `0 0 20px ${item.color}30` : 'none',
                color: isActive ? item.color : '#6b7280',
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg leading-none">{item.icon}</span>
            </motion.button>
          );
        })}

        {/* Connecting lines from center */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 340 340">
          {items.map((item, i) => {
            const { x, y } = getPos(i, items.length, 130);
            const isActive = item.id === activeId;
            return (
              <motion.line
                key={item.id}
                x1="170" y1="170"
                x2={170 + x} y2={170 + y}
                stroke={item.color}
                strokeOpacity={isActive ? 0.5 : 0.1}
                strokeWidth={isActive ? 1.5 : 0.5}
                strokeDasharray={isActive ? '4 3' : 'none'}
                animate={{ strokeOpacity: isActive ? 0.5 : 0.1 }}
                transition={{ duration: 0.3 }}
              />
            );
          })}
        </svg>
      </div>

      {/* Detail panel */}
      <div className="flex-1 min-w-0 max-w-sm">
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass-premium rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{active.icon}</span>
                <div>
                  <h3
                    className="font-semibold text-white"
                    style={{ fontFamily: 'var(--font-space-grotesk)', color: active.color }}
                  >
                    {active.label}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#9ca3af] leading-relaxed mb-4">{active.description}</p>
              <ul className="space-y-2">
                {active.details.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-[#6b7280]">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: active.color }} />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
