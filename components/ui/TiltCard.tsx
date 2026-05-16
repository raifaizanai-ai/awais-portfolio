'use client';

import { useRef, MouseEvent } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}

/**
 * CSS-3D perspective tilt card — mouse-driven rotateX/Y.
 * No Three.js overhead; works great on service/expertise cards.
 */
export function TiltCard({ children, className = '', intensity = 12, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 … +0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    ref.current.style.transform = `
      perspective(900px)
      rotateY(${x * intensity * 2}deg)
      rotateX(${-y * intensity}deg)
      scale3d(1.025, 1.025, 1.025)
    `;
    ref.current.style.transition = 'transform 0.08s ease';

    if (glare && glareRef.current) {
      const angle = Math.atan2(y, x) * (180 / Math.PI);
      glareRef.current.style.opacity = '1';
      glareRef.current.style.transform = `rotate(${angle + 90}deg)`;
    }
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    ref.current.style.transition = 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)';

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {children}

      {/* Glare highlight */}
      {glare && (
        <div
          ref={glareRef}
          className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden"
          style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              left: '-50%',
              width: '200%',
              height: '200%',
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)',
              transformOrigin: '50% 50%',
            }}
          />
        </div>
      )}
    </div>
  );
}
