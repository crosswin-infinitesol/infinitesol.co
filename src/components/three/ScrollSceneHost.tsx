'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useSceneStore } from '@/store/useSceneStore';

const Scene3D = dynamic(() => import('./Scene3D'), {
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

    const checkMobile = () => setIsMobile(window.innerWidth < 900);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-obsidian"
    >
      {/* Instant-paint optical gradient backdrop (protects LCP before WebGL mounts) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 38%, rgba(110, 86, 255, 0.28) 0%, rgba(34, 240, 216, 0.08) 32%, rgba(6, 6, 12, 0) 62%), radial-gradient(circle at 18% 82%, rgba(34, 240, 216, 0.14) 0%, rgba(6, 6, 12, 0) 52%), #06060c',
        }}
      />
      <div className="cyber-grid absolute inset-0 opacity-75" />

      {/* Live 60fps R3F WebGL Canvas */}
      {mounted && !reducedMotion && webglSupported && (
        <div className="absolute inset-0 animate-[fadeIn_1.1s_ease-out_forwards]">
          <Scene3D isMobile={isMobile} />
        </div>
      )}

      {/* Subtle gradient edge vignette to keep typography ultra-legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,6,12,0.45) 0%, rgba(6,6,12,0.08) 28%, rgba(6,6,12,0.16) 72%, rgba(6,6,12,0.72) 100%)',
        }}
      />
    </div>
  );
}
