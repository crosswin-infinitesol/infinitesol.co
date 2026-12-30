'use client';

import { useEffect, useRef } from 'react';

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
 * Drives opacity directly via rAF (zero React re-renders, respects `prefers-reduced-motion`).
 */
export function SolarHorizonTransition({ zIndex = 15 }: SolarHorizonTransitionProps) {
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const direct = reduce || isTouch;
    let raf = 0;
    let smoothP = 0;
    let initialized = false;

    const tick = () => {
      const dock = document.getElementById('light-dock');
      const veil = veilRef.current;

      if (dock && veil) {
        const r = dock.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // 0 until #light-dock genuinely scrolls into view below the fold; 1 once crossing upper third
        const raw = smoothstep(clamp((vh * 0.92 - r.top) / (vh * 0.62), 0, 1));

        if (!initialized || direct) {
          smoothP = raw;
          initialized = true;
        } else {
          smoothP += (raw - smoothP) * 0.14;
        }

        // Only keep the white veil visible while at or past the transition entry
        const visible = smoothP > 0.004;
        veil.style.opacity = visible ? smoothP.toFixed(3) : '0';
        veil.style.visibility = visible ? 'visible' : 'hidden';
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
        background:
          'linear-gradient(180deg, #f3f6fa 0%, #ffffff 50%, #edf2f7 100%)',
      }}
    />
  );
}
