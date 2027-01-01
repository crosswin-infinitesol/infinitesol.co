'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { assetPath } from '@/lib/utils';

interface CometRun {
  id: number;
  startTopPct: number;
  durationSec: number;
  lengthPx: number;
  angleDeg: number;
}

/**
 * Orbital atmosphere anchored cleanly to the visible white `#light-dock` screen
 * across the homepage and all subpages:
 * - Middle-right & bottom-left true-alpha PNG stratospheric clouds.
 * - A single small, code-animated vector comet powered by `motion/react`
 *   (no raster comet image) that enters from right -> left at random intervals
 *   strictly while the visitor is viewing the white section.
 */
export function CornerSpaceAtmosphere() {
  const [inWhiteScreen, setInWhiteScreen] = useState(false);
  const [comet, setComet] = useState<CometRun | null>(null);

  useEffect(() => {
    const dock = document.getElementById('light-dock');
    if (!dock) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let runId = 0;
    let isVisible = false;
    let hasTriggeredEntry = false;
    let spawnTimer: ReturnType<typeof setTimeout> | null = null;
    let clearTimer: ReturnType<typeof setTimeout> | null = null;

    const clearTimers = () => {
      if (spawnTimer) {
        clearTimeout(spawnTimer);
        spawnTimer = null;
      }
      if (clearTimer) {
        clearTimeout(clearTimer);
        clearTimer = null;
      }
    };

    const launchComet = () => {
      spawnTimer = null;
      if (reduce) return;
      runId += 1;
      const durationSec = Number((3.2 + Math.random() * 1.4).toFixed(2));
      const startTopPct = 0;
      const lengthPx = Math.round(140 + Math.random() * 55);
      // Matches diagonal top-right -> 75% height left travel vector (-130vw, +75vh)
      const angleDeg = -Number((19 + Math.random() * 3).toFixed(1));

      setComet({ id: runId, startTopPct, durationSec, lengthPx, angleDeg });

      clearTimer = setTimeout(() => {
        clearTimer = null;
        setComet(null);
        // Calm rare interval between crossings (12s - 24s)
        if (isVisible) {
          spawnTimer = setTimeout(launchComet, 12000 + Math.random() * 12000);
        }
      }, durationSec * 1000 + 250);
    };

    const checkVisibility = () => {
      const r = dock.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const nextVisible = r.top < vh * 0.45 && r.bottom > vh * 0.45;
      if (nextVisible !== isVisible) {
        isVisible = nextVisible;
        setInWhiteScreen(nextVisible);

        if (reduce) return;
        if (nextVisible) {
          if (!hasTriggeredEntry) {
            hasTriggeredEntry = true;
            if (!spawnTimer && !clearTimer) {
              spawnTimer = setTimeout(launchComet, 450);
            }
          } else if (!spawnTimer && !clearTimer) {
            spawnTimer = setTimeout(launchComet, 3500 + Math.random() * 5000);
          }
        } else if (spawnTimer && !clearTimer) {
          clearTimeout(spawnTimer);
          spawnTimer = null;
        }
      }
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
      clearTimers();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Bottom-left true-alpha orbital cloud wisp (opacity transition scoped strictly to cloud, not full viewport) */}
      <div
        className={`absolute -bottom-2 -left-2 w-[68vw] max-w-[720px] select-none transition-opacity duration-500 ease-out ${
          inWhiteScreen ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="corner-cloud-drift">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath('/images/corner-orbital-cloud.png')}
            alt=""
            loading="eager"
            decoding="async"
            className="block h-auto w-full -scale-x-100 -scale-y-100 object-contain object-left-bottom opacity-[0.82]"
          />
        </div>
      </div>

      {/* Single small, blue-only vector comet crossing top-right -> bottom-left */}
      <AnimatePresence>
        {comet && (
          <motion.div
            key={comet.id}
            initial={{ x: '108vw', y: '-2vh', opacity: 0, scale: 0.84 }}
            animate={{
              x: '-22vw',
              y: '75vh',
              opacity: [0, 0.9, 0.82, 0],
              scale: [0.84, 1, 0.88],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: comet.durationSec,
              ease: 'linear',
              opacity: { duration: comet.durationSec, times: [0, 0.1, 0.84, 1], ease: 'easeInOut' },
              scale: { duration: comet.durationSec, times: [0, 0.45, 1], ease: 'easeInOut' },
            }}
            className="pointer-events-none fixed left-0 select-none will-change-transform"
            style={{
              top: `${comet.startTopPct}%`,
              width: `${comet.lengthPx}px`,
              height: '44px',
              rotate: `${comet.angleDeg}deg`,
            }}
          >
            <svg
              viewBox="0 0 180 44"
              className="block h-full w-full overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id={`ion-tail-${comet.id}`} x1="12" y1="22" x2="176" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#007eb5" stopOpacity="0.82" />
                  <stop offset="22%" stopColor="#0097d9" stopOpacity="0.52" />
                  <stop offset="60%" stopColor="#5cc8f5" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`outer-tail-${comet.id}`} x1="12" y1="22" x2="156" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                  <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
                </linearGradient>
                <radialGradient id={`coma-halo-${comet.id}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#007eb5" stopOpacity="0.92" />
                  <stop offset="26%" stopColor="#0097d9" stopOpacity="0.62" />
                  <stop offset="62%" stopColor="#5cc8f5" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Wide faint blue outer plume */}
              <path
                d="M 12 18 L 156 14 L 156 30 L 12 26 Z"
                fill={`url(#outer-tail-${comet.id})`}
              />

              {/* Crisp tapering blue ion tail */}
              <path
                d="M 12 20.4 L 176 21.4 L 176 22.6 L 12 23.6 Z"
                fill={`url(#ion-tail-${comet.id})`}
              />

              {/* Blue coma glow halo */}
              <circle cx="13" cy="22" r="10.5" fill={`url(#coma-halo-${comet.id})`} />

              {/* Crisp glowing cyan-blue core */}
              <circle cx="13" cy="22" r="2.2" fill="#007eb5" />
              <circle cx="12.5" cy="21.6" r="1" fill="#e0f2fe" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
