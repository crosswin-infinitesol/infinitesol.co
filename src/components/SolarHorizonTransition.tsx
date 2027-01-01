'use client';

import { useEffect, useRef } from 'react';
import { scrollTelemetry } from '@/store/useSceneStore';

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smoothstep(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

interface SolarHorizonTransitionProps {
  /** Stack order for the fixed full-viewport veil (must sit below `#light-dock` & above hero/stage). */
  zIndex?: number;
}

/**
 * Full-viewport seamless Dark -> Light daylight morph (Apple / Lusion style):
 * No stickers, no cut-out images, no hard strip seam or SVG edge lines.
 * As `#light-dock` scrolls into view, the ENTIRE screen smoothly dissolves from
 * deep dark space into pure sunlit gallery white (`#f3f6fa -> #ffffff -> #edf2f7`).
 * Tracks scroll 1:1 via a single rAF coalesce per frame (zero secondary lerp lag,
 * zero idle CPU) so Lenis/touch scrolling drives the morph instantaneously.
 */
export function SolarHorizonTransition({ zIndex = 15 }: SolarHorizonTransitionProps) {
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let lastOpaque = false;
    let lastVisible = false;
    let lastOpStr = '';

    const setOpaque = (opaque: boolean) => {
      if (opaque === lastOpaque) return;
      lastOpaque = opaque;
      scrollTelemetry.veilOpaque = opaque;
      window.dispatchEvent(new CustomEvent('orbit:veil', { detail: opaque }));
    };

    const tick = () => {
      raf = 0;
      const dock = document.getElementById('light-dock');
      const veil = veilRef.current;

      if (dock && veil) {
        const r = dock.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // 0 until #light-dock genuinely scrolls into view below the fold; 1 once crossing upper third.
        // Direct 1:1 tracking (no secondary exponential lerp) eliminates rubber-band lag mid-transition.
        const p = smoothstep(clamp((vh * 0.92 - r.top) / (vh * 0.62), 0, 1));

        const visible = p > 0.004;
        const opStr = visible ? p.toFixed(3) : '0';
        if (opStr !== lastOpStr) {
          lastOpStr = opStr;
          veil.style.opacity = opStr;
        }
        if (visible !== lastVisible) {
          lastVisible = visible;
          veil.style.visibility = visible ? 'visible' : 'hidden';
        }

        setOpaque(p >= 0.995);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      scrollTelemetry.veilOpaque = false;
      window.dispatchEvent(new CustomEvent('orbit:veil', { detail: false }));
    };
  }, []);

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 will-change-[opacity]"
      style={{
        zIndex,
        opacity: 0,
        visibility: 'hidden',
        contain: 'strict',
        background:
          'linear-gradient(180deg, #f3f6fa 0%, #ffffff 50%, #edf2f7 100%)',
      }}
    />
  );
}
