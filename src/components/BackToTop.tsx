'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';

/**
 * Frameless editorial Back-to-Top ascent rail matching the right-edge orbital
 * tick language of `LusionStageHUD`. Appears strictly when the dark lunar
 * `<footer>` enters view, keeping every section above it uncluttered.
 */
export function BackToTop() {
  const pathname = usePathname();
  const overlayOpen = useSceneStore((s) => Boolean(s.drawer) || s.briefOpen);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);
  const fillRef = useRef<HTMLSpanElement>(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastVisible = false;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / max));

      const footer = document.querySelector('footer');
      const nextVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight * 0.92
        : false;

      if (nextVisible !== lastVisible) {
        lastVisible = nextVisible;
        setVisible(nextVisible);
      }

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
    };

    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [pathname]);

  const handleAscend = () => {
    setCursorLabel('');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis && !reduce) {
      lenis.scrollTo(0, { duration: 1.35 });
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const shown = visible && !overlayOpen;

  return (
    <button
      type="button"
      onClick={handleAscend}
      onPointerEnter={() => setCursorLabel('TOP')}
      onPointerLeave={() => setCursorLabel('')}
      aria-label="Back to top"
      title="Back to top"
      className={`group fixed bottom-[max(1.75rem,env(safe-area-inset-bottom))] right-4 z-[65] flex cursor-pointer flex-col items-center gap-2.5 bg-transparent px-1 py-1 transition-[opacity,transform] duration-300 ease-out focus-visible:outline-none sm:bottom-9 sm:right-8 ${
        shown
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      {/* Crisp aerospace upward arrow floating cleanly with no box */}
      <ArrowUp className="h-4 w-4 stroke-[1.5] text-white/85 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:text-[#5cc8f5]" />

      {/* Frameless vertical hairline scroll stem filling cleanly from bottom to top */}
      <span
        aria-hidden="true"
        className="relative block h-14 w-px overflow-hidden bg-white/22"
      >
        <span
          ref={fillRef}
          className="block h-full w-full origin-bottom bg-[#5cc8f5] will-change-transform"
          style={{ transform: 'scaleY(0)' }}
        />
      </span>

      {/* Whisper-quiet micro label */}
      <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.26em] text-white/55 transition-colors duration-300 group-hover:text-[#5cc8f5]">
        TOP
      </span>
    </button>
  );
}
