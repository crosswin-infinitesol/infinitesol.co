'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

export function PreloaderIntro() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#06060c] px-8 py-10"
        >
          <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span>InfiniteSol Software House</span>
            <span>Est. 2015</span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <BrandLogo className="scale-150" />
            <div className="relative h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#6e56ff] via-[#3bc9f5] to-[#22f0d8]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-xs tracking-[0.24em] text-[#22f0d8]">
              {String(progress).padStart(3, '0')}%
            </span>
          </motion.div>

          <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span>Dubai · Coimbatore</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="pointer-events-auto text-muted transition-colors hover:text-ink"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
