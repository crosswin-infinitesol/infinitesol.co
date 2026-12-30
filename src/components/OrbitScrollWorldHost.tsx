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
  { src: '/images/orbit-01-hero.jpg', origin: '50% 48%', pos: '50% 50%' },
  { src: '/images/orbit-02-systems.jpg', origin: '55% 48%', pos: '50% 50%' },
  { src: '/images/orbit-03-products.jpg', origin: '50% 46%', pos: '50% 50%' },
  { src: '/images/orbit-04-industries.jpg', origin: '54% 44%', pos: '50% 50%' },
  { src: '/images/orbit-05-ai.jpg', origin: '50% 48%', pos: '50% 50%' },
  { src: '/images/orbit-06-global.jpg', origin: '50% 52%', pos: '50% 50%' },
];

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

/**
 * Cinema Photographic Orbital Scroll Host:
 * - 6 real 65mm VFX-style monochrome cosmic crater/orbit plates generated via Nano Banana
 * - Continuous Steadicam dolly-zoom push + optical lens-blur cross-dissolve driven by scroll
 * - Lightweight transparent WebGL overlay of sparkling stardust + tumbling zero-gravity basalt rocks
 * - Full `prefers-reduced-motion` fallback
 */
export function OrbitScrollWorldHost() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const beamRef = useRef<HTMLDivElement>(null);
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

      // Soft zenith volumetric beam shimmer pulsing cleanly across seams
      const frac = scaled - Math.floor(scaled);
      const seamPulse = Math.exp(-Math.pow((frac - 0.5) / 0.18, 2));
      if (beamRef.current && !mq.matches) {
        beamRef.current.style.opacity = String(0.14 + seamPulse * 0.3);
        beamRef.current.style.transform = `translate3d(${(-smoothMX * 28).toFixed(1)}px, 0, 0)`;
      }

      layerRefs.current.forEach((layer, i) => {
        const img = imgRefs.current[i];
        if (!layer || !img) return;

        const d = scaled - i;
        const absD = Math.abs(d);
        const op = smooth(1 - absD / 0.72);

        layer.style.opacity = String(op);
        layer.style.zIndex = String(absD < 0.5 ? 12 : 8);

        if (mq.matches) {
          img.style.transform = 'scale(1.02)';
          img.style.filter = 'none';
          return;
        }

        // Smooth orbital push forward as you scroll deeper
        const scale = clamp(1.04 + d * 0.17 + Math.max(0, d) * 0.13, 0.96, 1.38);
        const tx = -smoothMX * (18 + absD * 10) - d * 14;
        const ty = smoothMY * (12 + absD * 6) + d * 8;
        const blur = absD > 0.35 ? Math.min(7, (absD - 0.35) * 14) : 0;

        img.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        img.style.filter =
          blur > 0.25
            ? `blur(${blur.toFixed(1)}px) brightness(${(0.96 + seamPulse * 0.14).toFixed(3)})`
            : 'none';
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
      {/* 6 Photorealistic Orbital Cinema Plates */}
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
              objectPosition: plate.pos,
              transform: 'scale(1.04)',
            }}
          />
        </div>
      ))}

      {/* Subtle volumetric zenith shaft shimmer over the plates */}
      <div
        ref={beamRef}
        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[44vw] -translate-x-1/2 opacity-15"
        style={{
          background:
            'radial-gradient(ellipse 46% 78% at 50% 8%, rgba(235, 245, 255, 0.55) 0%, rgba(160, 215, 245, 0.14) 44%, rgba(10, 12, 16, 0) 78%)',
        }}
      />

      {/* Transparent real-time 3D stardust motes & floating zero-gravity basalt pebbles */}
      {mounted && !reducedMotion && (
        <div className="pointer-events-none absolute inset-0 z-25 animate-[fadeIn_1.2s_ease-out_forwards]">
          <OrbitDustOverlay isMobile={isMobile} />
        </div>
      )}

      {/* Subtle edge vignette — keeps top sky open & seamless behind transparent header */}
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
