'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => <SplineFallback />,
});

function SplineFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-48 h-48">
        <div className="absolute inset-0 rounded-full border border-[#10b981]/20 animate-ping opacity-30" />
        <div className="absolute inset-4 rounded-full border border-[#06b6d4]/30" />
        <div className="absolute inset-8 rounded-full border border-[#10b981]/20 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-[#10b981] text-xs font-mono opacity-70">Loading 3D...</div>
        </div>
      </div>
    </div>
  );
}

type InteractiveRobotProps = {
  scene?: string;
  className?: string;
};

export function InteractiveRobot({
  scene = 'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode',
  className,
}: InteractiveRobotProps) {
  return (
    <div className={`w-full h-full ${className ?? ''}`}>
      <Suspense fallback={<SplineFallback />}>
        <Spline scene={scene} />
      </Suspense>
    </div>
  );
}
