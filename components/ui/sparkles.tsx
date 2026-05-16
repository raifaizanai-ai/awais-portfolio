'use client';

import { useEffect, useState, useRef } from 'react';
import { Particles } from '@tsparticles/react';
import type { Container, Engine } from '@tsparticles/engine';
import { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { cn } from '@/lib/utils';

type SparklesCoreProps = {
  id?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  className?: string;
  particleColor?: string;
  speed?: number;
};

export function SparklesCore({
  id,
  background = 'transparent',
  minSize = 0.6,
  maxSize = 1.4,
  particleDensity = 100,
  className,
  particleColor = '#ffffff',
  speed = 1,
}: SparklesCoreProps) {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particlesLoaded = async (container?: Container) => {
    // container available if needed
  };

  if (!init) return <div className={cn('w-full h-full', className)} style={{ background }} />;

  return (
    <Particles
      id={id ?? 'sparkles-core'}
      className={cn('w-full h-full', className)}
      particlesLoaded={particlesLoaded}
      options={{
        background: { color: { value: background } },
        fullScreen: { enable: false },
        fpsLimit: 60,
        interactivity: {
          events: {
            onClick: { enable: true, mode: 'push' },
            onHover: { enable: false },
          },
        },
        particles: {
          color: { value: particleColor },
          links: {
            color: particleColor,
            distance: 150,
            enable: true,
            opacity: 0.15,
            width: 1,
          },
          move: {
            enable: true,
            speed,
            direction: 'none',
            random: true,
            straight: false,
            outModes: { default: 'out' },
          },
          number: { density: { enable: true }, value: particleDensity },
          opacity: { value: { min: 0.1, max: 0.5 } },
          shape: { type: 'circle' },
          size: { value: { min: minSize, max: maxSize } },
        },
        detectRetina: true,
      }}
    />
  );
}
