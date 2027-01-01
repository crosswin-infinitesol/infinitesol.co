'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useSceneStore } from '@/store/useSceneStore';

const AlienComputerScene = dynamic(() => import('./three/AlienComputerScene'), {
  ssr: false,
  loading: () => null,
});

export function AlienScrollHost() {
  const webglSupported = useSceneStore((s) => s.webglSupported);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    let lastW = window.innerWidth;
    const checkMobile = () => setIsMobile(window.innerWidth < 900);
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      checkMobile();
    };
    checkMobile();
    window.addEventListener('resize', onResize);

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#f2f5fa]"
    >
      {/* Crisp pearlescent studio cyclorama + instant-LCP fallback poster */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(186, 230, 253, 0.55) 0%, rgba(224, 242, 254, 0.25) 35%, rgba(242, 245, 250, 1) 72%)',
        }}
      />

      {mounted && !reducedMotion && webglSupported ? (
        <div className="absolute inset-0 animate-[fadeIn_0.9s_ease-out_forwards]">
          <AlienComputerScene isMobile={isMobile} />
        </div>
      ) : (
        /* Static fallback image (our gorgeous high-key AI silicon wafer) for reduced motion */
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/world-05-ai.webp"
          alt=""
          className="h-full w-full object-cover opacity-85"
        />
      )}
    </div>
  );
}
