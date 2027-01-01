'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { scrollTelemetry } from '@/store/useSceneStore';
import { WORLD_BEATS } from '@/data/worlds';
import { assetPath } from '@/lib/utils';

const OrbitDustOverlay = dynamic(() => import('./three/OrbitDustOverlay'), {
  ssr: false,
  loading: () => null,
});

const ORBIT_PLATES: { src: string; mobileSrc?: string; origin: string }[] = [
  {
    src: '/images/orbit-01-hero.webp',
    mobileSrc: '/images/orbit-01-hero-mobile.webp',
    origin: '50% 48%',
  },
  {
    src: '/images/orbit-02-systems.webp',
    mobileSrc: '/images/orbit-02-systems-mobile.webp',
    origin: '52% 48%',
  },
  {
    src: '/images/orbit-03-products.webp',
    mobileSrc: '/images/orbit-03-products-mobile.webp',
    origin: '50% 46%',
  },
  {
    src: '/images/orbit-04-industries.webp',
    mobileSrc: '/images/orbit-04-industries-mobile.webp',
    origin: '52% 44%',
  },
  {
    src: '/images/orbit-05-ai.webp',
    mobileSrc: '/images/orbit-05-ai-mobile.webp',
    origin: '50% 48%',
  },
  {
    src: '/images/orbit-06-global.webp',
    mobileSrc: '/images/orbit-06-global-mobile.webp',
    origin: '50% 50%',
  },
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
  const dustWrapRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [entryBloomDone, setEntryBloomDone] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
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
      if (isTouch) return;
      scrollTelemetry.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollTelemetry.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (!isTouch) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let raf = 0;
    let smoothMX = 0;
    let smoothMY = 0;
    let prevNow = performance.now();
    let hiddenBehindVeil = scrollTelemetry.veilOpaque;
    const lastOp: string[] = ORBIT_PLATES.map((_, i) => (i === 0 ? '1' : '0'));
    const lastTransform = ORBIT_PLATES.map(() => '');
    let bloomPaused = false;

    const setBloomPaused = (paused: boolean) => {
      if (paused === bloomPaused) return;
      bloomPaused = paused;
      if (bloomRef.current) {
        bloomRef.current.style.animationPlayState = paused ? 'paused' : 'running';
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (hiddenBehindVeil) {
        setBloomPaused(true);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) * 0.001));
      prevNow = now;
      // Track scroll progress 1:1 — animateScrollToY already drives smooth frame-by-frame motion,
      // avoiding double-easing lag so crossfades respond on frame 1 at 60Hz, 120Hz, 144Hz, and mobile.
      const smoothP = scrollTelemetry.targetFlightProgress;
      if (!isTouch) {
        const alphaM = 1 - Math.exp(-4.5 * dt);
        smoothMX += (scrollTelemetry.targetMouseX - smoothMX) * alphaM;
        smoothMY += (scrollTelemetry.targetMouseY - smoothMY) * alphaM;
      }
      scrollTelemetry.flightProgress = smoothP;
      scrollTelemetry.mouseX = smoothMX;
      scrollTelemetry.mouseY = smoothMY;

      const n = WORLD_BEATS.length;
      const scaled = clamp(smoothP, 0, 1) * (n - 1);

      layerRefs.current.forEach((layer, i) => {
        const img = imgRefs.current[i];
        if (!layer || !img) return;

        // Monotonic stacking (zIndex = i + 1): full 0 -> 1 smoothstep dissolve with zero dead zones.
        // Keep all plates GPU-resident (opacity only, no visibility:hidden teardown/re-upload).
        const coveredByNext = i < n - 1 && scaled >= i + 0.995;
        const op =
          i === 0
            ? coveredByNext
              ? 0
              : 1
            : coveredByNext
              ? 0
              : smooth(scaled - (i - 1));

        const opStr = op > 0.002 ? op.toFixed(3) : '0';
        if (opStr !== lastOp[i]) {
          lastOp[i] = opStr;
          layer.style.opacity = opStr;
        }

        if (i === 0) {
          setBloomPaused(op <= 0.002);
        }

        if (op <= 0.002) return;

        let transformStr: string;
        if (mq.matches) {
          transformStr = 'scale(1.02)';
        } else if (isTouch) {
          const d = clamp(scaled - i, -1, 1);
          const mobileScale = clamp(1.02 + Math.abs(d) * 0.035 + d * 0.015, 1.02, 1.07);
          transformStr = `scale(${mobileScale.toFixed(4)})`;
        } else {
          const d = clamp(scaled - i, -1, 1);
          const scale = clamp(1.04 + d * 0.035 + Math.abs(d) * 0.02, 1.02, 1.11);
          const tx = -smoothMX * 12 - d * 14;
          const ty = smoothMY * 8 + d * 6;
          transformStr = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        }

        if (transformStr !== lastTransform[i]) {
          lastTransform[i] = transformStr;
          img.style.transform = transformStr;

          // Keep real-pixel halation layers locked pixel-for-pixel onto Plate 01!
          if (i === 0) {
            if (bloomRef.current) bloomRef.current.style.transform = transformStr;
            if (entryBloomRef.current) entryBloomRef.current.style.transform = transformStr;
          }
        }
      });

      raf = requestAnimationFrame(tick);
    };

    const onVeil = (e: Event) => {
      const nextOpaque = Boolean((e as CustomEvent<boolean>).detail);
      hiddenBehindVeil = nextOpaque;
      if (dustWrapRef.current) {
        dustWrapRef.current.style.visibility = nextOpaque ? 'hidden' : 'visible';
      }
      if (nextOpaque) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        setBloomPaused(true);
      } else {
        setBloomPaused(lastOp[0] === '0');
        prevNow = performance.now();
        if (!raf) raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('orbit:veil', onVeil);
    if (!hiddenBehindVeil) {
      raf = requestAnimationFrame(tick);
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('orbit:veil', onVeil);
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
          style={{
            opacity: i === 0 ? 1 : 0,
            zIndex: i + 1,
          }}
        >
          <picture className="contents">
            {plate.mobileSrc && (
              <source media="(max-width: 639px)" srcSet={assetPath(plate.mobileSrc)} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={assetPath(plate.src)}
              alt=""
              decoding={i === 0 ? 'sync' : 'async'}
              loading="eager"
              className="h-full w-full object-cover will-change-transform"
              style={{
                transformOrigin: plate.origin,
                transform: 'scale(1.04)',
              }}
            />
          </picture>

          {/* Self-masked real-pixel halation bloom: brightens ONLY the photo's own light shaft, mist & suit */}
          {i === 0 && (
            <>
              <picture className="contents">
                {plate.mobileSrc && (
                  <source media="(max-width: 639px)" srcSet={assetPath(plate.mobileSrc)} />
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={bloomRef}
                  src={assetPath(plate.src)}
                  alt=""
                  decoding="sync"
                  loading="eager"
                  className="beam-halation-pulse pointer-events-none absolute inset-0 h-full w-full select-none object-cover will-change-[transform,opacity]"
                  style={{
                    transformOrigin: plate.origin,
                    transform: 'scale(1.04)',
                    filter: isMobile
                      ? 'contrast(1.9) brightness(0.95) blur(5px)'
                      : 'contrast(2.1) brightness(0.96) blur(10px)',
                    mixBlendMode: 'screen',
                  }}
                />
              </picture>
              {/* Initial natural highlight surge right as the preloader lifts — unmounts once finished */}
              {!entryBloomDone && (
                <picture className="contents">
                  {plate.mobileSrc && (
                    <source media="(max-width: 639px)" srcSet={assetPath(plate.mobileSrc)} />
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={entryBloomRef}
                    src={assetPath(plate.src)}
                    alt=""
                    decoding="sync"
                    loading="eager"
                    onAnimationEnd={() => setEntryBloomDone(true)}
                    className="hero-entry-bloom pointer-events-none absolute inset-0 h-full w-full select-none object-cover will-change-[transform,opacity]"
                    style={{
                      transformOrigin: plate.origin,
                      transform: 'scale(1.04)',
                      filter: isMobile
                        ? 'contrast(2.1) brightness(1.08) blur(6px)'
                        : 'contrast(2.4) brightness(1.12) blur(14px)',
                      mixBlendMode: 'screen',
                    }}
                  />
                </picture>
              )}
            </>
          )}
        </div>
      ))}

      {/* Subtle circular GLSL bokeh stardust motes floating quietly in depth */}
      {mounted && !reducedMotion && (
        <div
          ref={dustWrapRef}
          className="pointer-events-none absolute inset-0 z-25 animate-[fadeIn_1.1s_ease-out_forwards]"
        >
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
