'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type Dot = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  delay: number;
};

function DotGrid({
  dotSize = 3,
  dotGap = 14,
  colors = ['#10b981', '#06b6d4', '#f59e0b'],
  speed = 2,
}: {
  dotSize?: number;
  dotGap?: number;
  colors?: string[];
  speed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const elapsed = (Date.now() - startRef.current) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / dotGap) + 1;
      const rows = Math.ceil(canvas.height / dotGap) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * dotGap;
          const y = r * dotGap;
          const wave = Math.sin(x * 0.05 + elapsed * speed) * Math.cos(y * 0.05 + elapsed * speed * 0.7);
          const alpha = (wave * 0.5 + 0.5) * 0.6;
          const colorIdx = Math.floor(((c + r) % colors.length));
          ctx.fillStyle = colors[colorIdx];
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, dotSize / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameRef.current);
      ro.disconnect();
    };
  }, [dotSize, dotGap, colors, speed]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

type CanvasRevealEffectProps = {
  animationSpeed?: number;
  dotSize?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotGap?: number;
};

export function CanvasRevealEffect({
  animationSpeed = 2,
  dotSize = 3,
  colors = [[16, 185, 129], [6, 182, 212]],
  containerClassName,
  dotGap = 14,
}: CanvasRevealEffectProps) {
  const hexColors = colors.map(([r, g, b]) =>
    `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  );

  return (
    <div className={cn('w-full h-full relative overflow-hidden', containerClassName)}>
      <DotGrid dotSize={dotSize} dotGap={dotGap} colors={hexColors} speed={animationSpeed} />
    </div>
  );
}

export function CardWithReveal({
  children,
  revealContent,
  className,
}: {
  children: React.ReactNode;
  revealContent?: React.ReactNode;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={cn('relative overflow-hidden rounded-2xl group', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0"
          >
            {revealContent ?? (
              <CanvasRevealEffect animationSpeed={3} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
