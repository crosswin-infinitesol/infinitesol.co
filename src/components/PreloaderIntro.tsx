'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { useSceneStore } from '@/store/useSceneStore';

function getBootPhase(progress: number) {
  if (progress >= 96) return 'READY FOR LAUNCH';
  if (progress >= 66) return 'PREPARING STAGE';
  if (progress >= 33) return 'SYNCING VISUALS';
  return 'INITIALIZING DISPLAY';
}

export function PreloaderIntro() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const setPreloaderDone = useSceneStore((s) => s.setPreloaderDone);

  const finishBoot = () => {
    setPreloaderDone(true);
    setVisible(false);
  };

  useEffect(() => {
    const navEntries = performance.getEntriesByType?.('navigation') as PerformanceNavigationTiming[] | undefined;
    const isBackNav =
      Boolean((window as unknown as { __skipPreloaderOnce?: boolean }).__skipPreloaderOnce) ||
      navEntries?.[0]?.type === 'back_forward';

    if (isBackNav || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      (window as unknown as { __skipPreloaderOnce?: boolean }).__skipPreloaderOnce = false;
      setPreloaderDone(true);
      setVisible(false);
      return;
    }

    setPreloaderDone(false);

    const start = performance.now();
    const duration = 1800;
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.85 ? t * 1.02 : 0.867 + ((t - 0.85) / 0.15) * 0.133;
      setProgress(Math.min(100, Math.round(eased * 100)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // Trigger hero CipherText decode right as the split-airlock shutter opens
        holdTimer = setTimeout(() => {
          setPreloaderDone(true);
          setVisible(false);
        }, 220);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [setPreloaderDone]);

  const ringRadius = 112;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);
  const phase = getBootPhase(progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.82 } }}
        >
          {/* Split-airlock shutter panels parting vertically on launch (seamless until exit) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#080a0e]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#080a0e]"
          />

          {/* Subtle cockpit corner brackets */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute inset-5 sm:inset-8"
          >
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-white/28" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-white/28" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/28" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/28" />
          </motion.div>

          {/* Compact Top Status Bar */}
          <motion.div
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex w-full items-center justify-between px-6 pt-7 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 sm:px-11 sm:pt-10"
          >
            <span className="inline-flex items-center gap-2.5 text-slate-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0097d9] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0097d9]" />
              </span>
              <span>FLIGHT-OS</span>
            </span>
            <span className="text-[#5cc8f5]/90">{progress >= 100 ? 'ONLINE' : 'BOOTING'}</span>
          </motion.div>

          {/* Center Orbital Ring, Logo, Percentage & Single Active Phase Line */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.32 }}
            className="relative z-10 flex flex-col items-center justify-center px-6"
          >
            <div className="relative flex h-[236px] w-[236px] items-center justify-center sm:h-[280px] sm:w-[280px]">
              {/* Rotating dashed outer ring */}
              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="124"
                  fill="none"
                  stroke="rgba(255,255,255,0.13)"
                  strokeWidth="1"
                  strokeDasharray="3 9"
                />
              </svg>

              {/* Glowing cyan circular progress arc */}
              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="130"
                  cy="130"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="130"
                  cy="130"
                  r={ringRadius}
                  fill="none"
                  stroke="#0097d9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(0,151,217,0.75))',
                  }}
                />
              </svg>

              {/* Untouched original logo + crisp numeric counter */}
              <div className="relative flex flex-col items-center gap-3.5">
                <BrandLogo className="scale-105" />
                <span className="font-mono text-3xl font-medium tabular-nums tracking-[0.14em] text-white">
                  {String(progress).padStart(2, '0')}
                  <span className="text-base text-[#5cc8f5]">%</span>
                </span>
              </div>
            </div>

            {/* Slim horizontal bar + single live boot status line */}
            <div className="mt-7 flex w-48 flex-col items-center gap-3 sm:w-56">
              <div className="h-[2px] w-full overflow-hidden bg-white/10">
                <div
                  className="h-full origin-left bg-gradient-to-r from-white/80 via-[#5cc8f5] to-[#0097d9]"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300">
                {phase}
              </span>
            </div>
          </motion.div>

          {/* Minimal Bottom Strip */}
          <motion.div
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex w-full items-center justify-center px-6 pb-7 sm:pb-10"
          >
            <button
              type="button"
              onClick={finishBoot}
              className="pointer-events-auto cursor-pointer border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300 transition hover:border-white/40 hover:text-white"
            >
              Skip →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
