'use client';

import { useEffect, useRef } from 'react';
import { scrollTelemetry } from '@/store/useSceneStore';
import { WORLD_BEATS } from '@/data/worlds';

const WORLD_IMAGES = [
  { src: '/images/world-01-hq.webp', origin: '62% 48%', pos: '50% 50%', alt: 'Sunlit Dubai glass technology headquarters' },
  { src: '/images/world-02-systems.webp', origin: '64% 46%', pos: '50% 50%', alt: 'Bright minimalist engineering campus atrium' },
  { src: '/images/world-03-product.webp', origin: '36% 52%', pos: '50% 50%', alt: 'Sunlit product design studio desk with laptop and phone' },
  { src: '/images/world-04-industries.webp', origin: '58% 45%', pos: '50% 50%', alt: 'Daytime aerial skyline over turquoise waterfront' },
  { src: '/images/world-05-ai.webp', origin: '64% 48%', pos: '50% 50%', alt: 'High-key macro optical AI silicon processor wafer' },
  { src: '/images/world-06-global.webp', origin: '50% 62%', pos: '50% 72%', alt: 'Daylight orbital Earth horizon over turquoise sea' },
];

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

/**
 * Cinema Photographic Scroll-World Host:
 * Replaces drawn wireframe 3D geometry with real, sunlit architectural photography
 * animated via continuous Steadicam dolly-zoom push, gentle mouse parallax,
 * optical depth-blur aperture transitions, and rAF smoothing (60fps, $0 cost).
 */
export function PhotoScrollWorldHost() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let smoothProgress = 0;
    let smoothMX = 0;
    let smoothMY = 0;

    const onPointerMove = (e: PointerEvent) => {
      scrollTelemetry.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollTelemetry.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = () => {
      smoothProgress += (scrollTelemetry.targetFlightProgress - smoothProgress) * (reduce ? 1 : 0.12);
      smoothMX += (scrollTelemetry.targetMouseX - smoothMX) * 0.06;
      smoothMY += (scrollTelemetry.targetMouseY - smoothMY) * 0.06;

      const n = WORLD_BEATS.length;
      const scaled = clamp(smoothProgress, 0, 1) * (n - 1);

      // Subtle sunlit aperture bloom peaking halfway between worlds
      const frac = scaled - Math.floor(scaled);
      const seamPulse = Math.exp(-Math.pow((frac - 0.5) / 0.16, 2));
      if (flashRef.current && !reduce) {
        flashRef.current.style.opacity = String(seamPulse * 0.34);
      }

      layerRefs.current.forEach((layer, i) => {
        const img = imgRefs.current[i];
        if (!layer || !img) return;

        // Signed distance from active camera focus (-1 approaching, 0 inside, +1 leaving past)
        const d = scaled - i;
        const absD = Math.abs(d);

        // Smooth wide overlapping optical dissolve so there is never a gap or hard cut
        const op = smooth(1 - absD / 0.72);
        layer.style.opacity = String(op);
        layer.style.zIndex = String(absD < 0.5 ? 20 : 10);

        if (reduce) {
          img.style.transform = 'scale(1.02)';
          img.style.filter = 'none';
          return;
        }

        // Continuous forward dolly-zoom camera push:
        // approaching world glides in (0.94 -> 1.06), leaving world surges forward (1.06 -> 1.32)
        const dollyScale = 1.06 + d * 0.18 + Math.max(0, d) * 0.14;
        const px = -smoothMX * (14 + absD * 8) - d * 18;
        const py = smoothMY * (10 + absD * 6) + (d * 10);
        const blur = absD > 0.34 ? Math.min(7, (absD - 0.34) * 14) : 0;

        img.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(${clamp(dollyScale, 0.96, 1.42).toFixed(4)})`;
        img.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px) brightness(${(1 + seamPulse * 0.08).toFixed(3)})` : `brightness(${(1 + seamPulse * 0.04).toFixed(3)})`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#f5f7fb]"
    >
      {WORLD_IMAGES.map((item, i) => (
        <div
          key={item.src}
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
            src={item.src}
            alt=""
            decoding={i === 0 ? 'sync' : 'async'}
            loading={i <= 1 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover will-change-transform"
            style={{
              transformOrigin: item.origin,
              objectPosition: item.pos,
              transform: 'scale(1.06)',
            }}
          />
        </div>
      ))}

      {/* Soft sunlit optical flare pulse during portal transitions */}
      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 z-30 opacity-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.92) 0%, rgba(224,242,254,0.45) 45%, rgba(255,255,255,0) 78%)',
        }}
      />

      {/* Crisp airy pearl wash ensuring high-contrast dark typography across all photos */}
      <div
        className="pointer-events-none absolute inset-0 z-40"
        style={{
          background:
            'linear-gradient(180deg, rgba(245,247,251,0.52) 0%, rgba(245,247,251,0.14) 22%, rgba(245,247,251,0.12) 78%, rgba(245,247,251,0.68) 100%)',
        }}
      />
    </div>
  );
}
