'use client';

import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/data/homepage';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import { scrollToSection } from './SmoothScrollProvider';

export function ChapterHUD() {
  const activeChapter = useSceneStore((s) => s.activeChapter);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const next = Math.round(scrollTelemetry.targetProgress * 100);
      setPct((prev) => (prev === next ? prev : next));
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      {/* Top razor-thin glowing scroll progress line */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/5">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#6e56ff] via-[#3bc9f5] to-[#22f0d8] transition-transform duration-100"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>

      {/* Desktop right-side chapter rail */}
      <aside
        aria-label="Page chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        <span className="mb-1 font-mono text-[10px] tracking-[0.22em] text-glacier">
          {String(pct).padStart(2, '0')}%
        </span>
        {CHAPTERS.map((ch, idx) => {
          const active = idx === activeChapter;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              aria-label={`Jump to ${ch.label}`}
              className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  active
                    ? 'translate-x-0 text-ink opacity-100'
                    : 'translate-x-2 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {ch.index} · {ch.shortLabel}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-5 w-1.5 bg-gradient-to-b from-[#6e56ff] to-[#22f0d8] shadow-[0_0_12px_rgba(34,240,216,0.9)]'
                    : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/70'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
