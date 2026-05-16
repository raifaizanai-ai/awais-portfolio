'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { clsx } from 'clsx';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className,
  external,
}: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  const base = clsx(
    'relative inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 cursor-pointer select-none overflow-hidden',
    {
      'px-4 py-2 text-sm rounded-lg': size === 'sm',
      'px-6 py-3 text-base rounded-xl': size === 'md',
      'px-8 py-4 text-lg rounded-xl': size === 'lg',
    },
    {
      'bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white shadow-lg shadow-[#10b981]/25 hover:shadow-[#10b981]/40 hover:scale-[1.02]':
        variant === 'primary',
      'glass border border-white/10 text-white hover:border-[#10b981]/50 hover:bg-white/5':
        variant === 'secondary',
      'text-[#10b981] hover:text-white hover:bg-[#10b981]/10 border border-transparent hover:border-[#10b981]/30':
        variant === 'ghost',
    },
    className
  );

  const inner = (
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  );

  const wrapper = (
    <div
      ref={ref}
      className="magnetic-btn"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1)' }}
    >
      <motion.button
        className={base}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {inner}
        {variant === 'primary' && (
          <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        )}
      </motion.button>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="inline-block"
      >
        {wrapper}
      </a>
    );
  }

  return wrapper;
}
