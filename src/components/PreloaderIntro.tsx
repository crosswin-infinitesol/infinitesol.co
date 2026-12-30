'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { useSceneStore } from '@/store/useSceneStore';

const BOOT_STEPS = [
  { at: 0, code: 'SYS', label: 'INITIALIZING DISPLAY KERNEL' },
  { at: 24, code: 'IMG', label: 'LINKING VISUAL CHANNELS [06/06]' },
  { at: 52, code: 'GFX', label: 'COMPILING OPTICAL SHADER PIPELINE' },
  { at: 80, code: 'NAV', label: 'TELEMETRY LOCKED · CLEARED FOR LAUNCH' },
];

const SEGMENT_COUNT = 24;

export function PreloaderIntro() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const setPreloaderDone = useSceneStore((s) => s.setPreloaderDone);

  const finishBoot = () => {
    setPreloaderDone(true);
    setVisible(false);
  };

  useEffect(() => {
    setPreloaderDone(false);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPreloaderDone(true);
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1800; // Snappy, readable spacecraft boot sequence
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Slight stepped aerospace easing so each boot line lingers cleanly
      const eased = t < 0.85 ? t * 1.02 : 0.867 + ((t - 0.85) / 0.15) * 0.133;
      setProgress(Math.min(100, Math.round(eased * 100)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // Trigger hero CipherText decode right as the airlock shutter starts opening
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

  const filledSegments = Math.round((progress / 100) * SEGMENT_COUNT);
  const ringRadius = 112;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.82 } }}
        >
          {/* Split-airlock shutter panels parting vertically on launch */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 border-b border-white/[0.08] bg-[#080a0e]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 border-t border-white/[0.08] bg-[#080a0e]"
          />

          {/* Subtle cockpit visor scanline texture */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 4px)',
            }}
          />

          {/* Sweeping radar scanline */}
          <motion.div
            exit={{ opacity: 0 }}
            animate={{ y: ['-10vh', '110vh'] }}
            transition={{
              y: { duration: 2.6, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 0.2 },
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#5cc8f5]/45 to-transparent"
          />

          {/* Cockpit corner brackets */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute inset-5 sm:inset-8"
          >
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-white/30" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-white/30" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/30" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/30" />
          </motion.div>

          {/* Top Telemetry Strip */}
          <motion.div
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 flex w-full items-center justify-between px-5 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:px-12 sm:pt-11 sm:tracking-[0.22em]"
          >
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0097d9] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0097d9]" />
              </span>
              <span className="text-slate-200">INFINITESOL</span>
              <span className="hidden text-slate-500 sm:inline">// FLIGHT-OS 2.6</span>
            </span>
            <span className="hidden sm:inline">DXB 25.20°N · CBE 11.01°N</span>
            <span className="sm:hidden">FLIGHT-OS 2.6</span>
          </motion.div>

          {/* Center Orbital Reticle & Instant-Paint Logo */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.32 }}
            className="relative z-10 flex flex-col items-center justify-center px-6"
          >
            <div className="relative flex h-[232px] w-[232px] items-center justify-center sm:h-[296px] sm:w-[296px]">
              {/* Crosshair axis lines */}
              <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-white/[0.07]" />
              <span className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-white/[0.07]" />

              {/* Rotating dashed outer degree ring */}
              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 h-full w-full animate-[spin_20s_linear_infinite]"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="124"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                  strokeDasharray="3 9"
                />
              </svg>

              {/* Progress lock arc */}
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

              {/* Cardinal bearings */}
              <span className="absolute top-1.5 font-mono text-[8px] tracking-[0.2em] text-slate-500">
                000
              </span>
              <span className="absolute bottom-1.5 font-mono text-[8px] tracking-[0.2em] text-slate-500">
                180
              </span>
              <span className="absolute left-1 font-mono text-[8px] tracking-[0.2em] text-slate-500">
                270
              </span>
              <span className="absolute right-1 font-mono text-[8px] tracking-[0.2em] text-slate-500">
                090
              </span>

              {/* Instant-visible original InfiniteSol logo + live percentage */}
              <div className="relative flex flex-col items-center gap-3.5">
                <BrandLogo className="scale-105" />
                <span className="font-mono text-3xl font-medium tabular-nums tracking-[0.14em] text-white">
                  {String(progress).padStart(3, '0')}
                  <span className="text-base text-[#5cc8f5]">%</span>
                </span>
              </div>
            </div>

            {/* Segmented aerospace progress bar */}
            <div className="mt-7 flex items-center gap-1">
              {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
                const filled = i < filledSegments;
                return (
                  <span
                    key={i}
                    className="h-2.5 w-1.5 transition-colors duration-100"
                    style={{
                      backgroundColor: filled
                        ? i > SEGMENT_COUNT - 6
                          ? '#5cc8f5'
                          : '#e2e8f0'
                        : 'rgba(255,255,255,0.1)',
                      boxShadow:
                        filled && i === filledSegments - 1
                          ? '0 0 10px rgba(92,200,245,0.9)'
                          : 'none',
                    }}
                  />
                );
              })}
            </div>

            {/* Full readable 4-line flight-computer boot log */}
            <div className="mt-6 w-full max-w-sm space-y-1.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3 font-mono text-[9.5px] uppercase tracking-[0.1em] sm:px-4 sm:text-[10px] sm:tracking-[0.16em]">
              {BOOT_STEPS.map((step, idx) => {
                const nextAt = BOOT_STEPS[idx + 1]?.at ?? 100;
                const started = progress >= step.at;
                const done = progress >= nextAt || progress >= 100;
                return (
                  <div
                    key={step.code}
                    className={`flex items-center justify-between gap-3 transition-opacity duration-300 ${
                      started ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    <span className="truncate text-slate-300">
                      <span className="mr-2 text-slate-500">{step.code}</span>
                      {step.label}
                    </span>
                    <span
                      className={
                        done
                          ? 'shrink-0 text-[#5cc8f5]'
                          : started
                            ? 'shrink-0 animate-pulse text-white'
                            : 'shrink-0 text-slate-600'
                      }
                    >
                      {done ? '[ OK ]' : started ? '[ .. ]' : '[ -- ]'}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom Console Strip */}
          <motion.div
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 flex w-full items-center justify-between px-5 pb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:px-12 sm:pb-11 sm:tracking-[0.22em]"
          >
            <span>STATUS · {progress >= 100 ? 'CLEARED' : 'BOOTING'}</span>
            <button
              type="button"
              onClick={finishBoot}
              className="pointer-events-auto cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-slate-300 transition hover:border-white/40 hover:text-white"
            >
              Skip Boot →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
