'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { scrollTelemetry } from '@/store/useSceneStore';
import { WORLD_BEATS } from '@/data/worlds';

const OrbitDustOverlay = dynamic(() => import('./three/OrbitDustOverlay'), {
  ssr: false,
  loading: () => null,
});

const ORBIT_PLATES = [
  { src: '/images/orbit-01-hero.jpg', origin: '50% 48%' },
  { src: '/images/orbit-02-systems.jpg', origin: '52% 48%' },
  { src: '/images/orbit-03-products.jpg', origin: '50% 46%' },
  { src: '/images/orbit-04-industries.jpg', origin: '52% 44%' },
  { src: '/images/orbit-05-ai.jpg', origin: '50% 48%' },
  { src: '/images/orbit-06-global.jpg', origin: '50% 50%' },
];

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

/**
 * Clean 6-plate orbital cinema backdrop + pure circular bokeh stardust overlay.
 * Plate 01 features a slow breathing zenith light-beam flash synced to its exact beam
 * and glowing crater floor pool as the landing image opens.
 */
export function OrbitScrollWorldHost() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const bloomRef = useRef<HTMLImageElement>(null);
  const entryBloomRef = useRef<HTMLImageElement>(null);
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

    const onPointerMove = (e: PointerEvent) => {
      scrollTelemetry.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollTelemetry.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let smoothP = 0;
    let smoothMX = 0;
    let smoothMY = 0;

    const tick = () => {
      smoothP += (scrollTelemetry.targetFlightProgress - smoothP) * (mq.matches ? 1 : 0.1);
      smoothMX += (scrollTelemetry.targetMouseX - smoothMX) * 0.055;
      smoothMY += (scrollTelemetry.targetMouseY - smoothMY) * 0.055;
      scrollTelemetry.flightProgress = smoothP;
      scrollTelemetry.mouseX = smoothMX;
      scrollTelemetry.mouseY = smoothMY;

      const n = WORLD_BEATS.length;
      const scaled = clamp(smoothP, 0, 1) * (n - 1);

      layerRefs.current.forEach((layer, i) => {
        const img = imgRefs.current[i];
        if (!layer || !img) return;

        const d = scaled - i;
        const absD = Math.abs(d);
        const op = smooth(1 - absD / 0.68);

        layer.style.opacity = String(op);
        layer.style.zIndex = String(absD < 0.5 ? 12 : 8);

        if (mq.matches) {
          img.style.transform = 'scale(1.02)';
          img.style.filter = 'none';
          return;
        }

        const scale = clamp(1.03 + d * 0.065 + Math.abs(d) * 0.03, 1.0, 1.15);
        const tx = -smoothMX * 14 - d * 16;
        const ty = smoothMY * 10 + d * 6;
        const blur = absD > 0.42 ? Math.min(4.5, (absD - 0.42) * 12) : 0;
        const transformStr = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

        img.style.transform = transformStr;
        img.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';

        // Keep real-pixel halation layers locked pixel-for-pixel onto Plate 01!
        if (i === 0) {
          if (bloomRef.current) bloomRef.current.style.transform = transformStr;
          if (entryBloomRef.current) entryBloomRef.current.style.transform = transformStr;
        }
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0a0c10]"
    >
      {/* 6 Original Razor-Sharp Orbital Cinema Plates */}
      {ORBIT_PLATES.map((plate, i) => (
        <div
          key={plate.src}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          className="absolute inset-0 will-change-[opacity]"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            src={plate.src}
            alt=""
            decoding={i === 0 ? 'sync' : 'async'}
            loading={i <= 1 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover will-change-transform"
            style={{
              transformOrigin: plate.origin,
              transform: 'scale(1.03)',
            }}
          />

          {/* Self-masked real-pixel halation bloom: brightens ONLY the photo's own light shaft, mist & suit */}
          {i === 0 && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={bloomRef}
                src={plate.src}
                alt=""
                decoding="sync"
                loading="eager"
                className="beam-halation-pulse pointer-events-none absolute inset-0 h-full w-full select-none object-cover will-change-[transform,opacity]"
                style={{
                  transformOrigin: plate.origin,
                  transform: 'scale(1.03)',
                  filter: 'contrast(2.1) brightness(0.96) blur(10px)',
                  mixBlendMode: 'screen',
                }}
              />
              {/* Initial natural highlight surge right as the preloader lifts */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={entryBloomRef}
                src={plate.src}
                alt=""
                decoding="sync"
                loading="eager"
                className="hero-entry-bloom pointer-events-none absolute inset-0 h-full w-full select-none object-cover will-change-[transform,opacity]"
                style={{
                  transformOrigin: plate.origin,
                  transform: 'scale(1.03)',
                  filter: 'contrast(2.4) brightness(1.12) blur(14px)',
                  mixBlendMode: 'screen',
                }}
              />
            </>
          )}
        </div>
      ))}

      {/* Subtle circular GLSL bokeh stardust motes floating quietly in depth */}
      {mounted && !reducedMotion && (
        <div className="pointer-events-none absolute inset-0 z-25 animate-[fadeIn_1.1s_ease-out_forwards]">
          <OrbitDustOverlay isMobile={isMobile} />
        </div>
      )}

      {/* Subtle edge vignette keeping the top sky open & bottom copy legible */}
      <div
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,12,16,0.14) 0%, rgba(10,12,16,0) 18%, rgba(10,12,16,0.04) 64%, rgba(10,12,16,0.74) 100%)',
        }}
      />
    </div>
  );
}
