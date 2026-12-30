'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useSceneStore } from '@/store/useSceneStore';

const ScrollWorldScene = dynamic(() => import('./ScrollWorldScene'), {
  ssr: false,
  loading: () => null,
});

export function ScrollSceneHost() {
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
      // Ignore mobile URL-bar height-only resizes (matches scroll-world hardening)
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
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-obsidian"
    >
      {/* Instant-paint optical backdrop protecting Hero LCP before WebGL mounts */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 70% 42%, rgba(110, 86, 255, 0.28) 0%, rgba(34, 240, 216, 0.08) 32%, rgba(6, 6, 12, 0) 62%), radial-gradient(circle at 18% 82%, rgba(34, 240, 216, 0.14) 0%, rgba(6, 6, 12, 0) 52%), #06060c',
        }}
      />
      <div className="cyber-grid absolute inset-0 opacity-65" />

      {/* Live 60fps 6-World Continuous 3D Camera Flight */}
      {mounted && !reducedMotion && webglSupported && (
        <div className="absolute inset-0 animate-[fadeIn_1s_ease-out_forwards]">
          <ScrollWorldScene isMobile={isMobile} />
        </div>
      )}

      {/* Subtle directional readability vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,6,12,0.42) 0%, rgba(6,6,12,0.06) 28%, rgba(6,6,12,0.14) 72%, rgba(6,6,12,0.68) 100%)',
        }}
      />
    </div>
  );
}
