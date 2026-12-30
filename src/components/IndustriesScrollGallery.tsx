'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/homepage';
import { useSceneStore } from '@/store/useSceneStore';
import { assetPath } from '@/lib/utils';

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}

/**
 * Rock-solid vertical-scroll -> horizontal-glide gallery for BOTH mobile and desktop.
 * Uses native CSS `position: sticky` + rAF `translate3d` instead of GSAP `pin: true`
 * so mobile browsers (iOS Safari / Chrome Android) glide smoothly with zero pin jitter,
 * zero cutoffs, and exact travel alignment.
 */
export function IndustriesScrollGallery() {
  const wrapperRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    if (mq.matches) {
      return () => {
        mq.removeEventListener('change', onMq);
        setCursorLabel('');
      };
    }

    let raf = 0;
    let smoothP = 0;
    let travel = 0;
    let maxScroll = 1;

    const recalc = () => {
      const wrapper = wrapperRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!wrapper || !viewport || !track) return;

      const vh = window.innerHeight || 1;
      travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      // Natural ~1:1 vertical-to-horizontal scroll distance (+ gentle settle buffer)
      const scrollSpan = Math.max(vh * 0.75, travel * 1.15);
      wrapper.style.height = `${Math.round(vh + scrollSpan)}px`;
      maxScroll = Math.max(1, wrapper.offsetHeight - vh);
    };

    recalc();
    // Re-measure after fonts/layout settle
    const settleTimer = setTimeout(recalc, 250);
    window.addEventListener('resize', recalc, { passive: true });
    window.addEventListener('orientationchange', recalc, { passive: true });

    const tick = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (wrapper && track) {
        const rect = wrapper.getBoundingClientRect();
        const raw = clamp(-rect.top / maxScroll, 0, 1);
        smoothP += (raw - smoothP) * 0.14;
        const p = Math.abs(raw - smoothP) < 0.0005 ? raw : smoothP;

        const tx = -p * travel;
        track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (countRef.current) {
          const idx = Math.min(
            INDUSTRIES.length,
            Math.max(1, Math.round(p * (INDUSTRIES.length - 1)) + 1)
          );
          countRef.current.textContent = `${String(idx).padStart(2, '0')} / ${String(INDUSTRIES.length).padStart(2, '0')}`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settleTimer);
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', recalc);
      window.removeEventListener('orientationchange', recalc);
      setCursorLabel('');
    };
  }, [setCursorLabel]);

  if (reducedMotion) {
    return (
      <section
        id="industries-gallery"
        aria-label="Select your industry"
        className="relative z-10 w-full py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
            <span className="h-[1px] w-8 bg-[#0097d9]" />
            Sector solutions
          </span>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-medium uppercase leading-[1.04] tracking-[-0.03em] text-[#0a0c10]">
            Select your <span className="not-italic text-[#0082bd]">industry</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries/${ind.id}`}
                className="group flex flex-col overflow-hidden rounded-none border border-slate-900/14 bg-white/95 shadow-[0_14px_36px_-24px_rgba(10,12,16,0.2)] transition hover:border-[#0097d9]/60"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(ind.image)}
                    alt={ind.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-semibold text-[#0a0c10]">
                    {ind.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {ind.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10]">
                    <span>Explore sector</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0097d9]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      id="industries-gallery"
      aria-label="Select your industry"
      className="relative z-10 w-full"
      style={{ height: '300vh' }}
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[540px] w-full flex-col justify-center overflow-x-clip pb-6 pt-20 sm:pb-8 sm:pt-24">
        {/* Section Header + Live Progress Bar (visible on both mobile & desktop) */}
        <div className="mx-auto w-full max-w-6xl shrink-0 px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px]">
                <span className="h-[1px] w-7 bg-[#0097d9] sm:w-8" />
                Sector solutions
              </span>
              <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-medium uppercase leading-[1.04] tracking-[-0.03em] text-[#0a0c10] sm:mt-2">
                Select your <span className="not-italic text-[#0082bd]">industry</span>
              </h2>
            </div>

            <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end lg:gap-2">
              <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-[10px] sm:tracking-[0.2em]">
                Scroll to glide →
              </p>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span
                  ref={countRef}
                  className="font-mono text-[10px] font-semibold tabular-nums tracking-[0.18em] text-[#007eb5]"
                >
                  01 / 06
                </span>
                <div className="h-[2px] w-24 bg-slate-900/12 sm:w-36">
                  <div
                    ref={progressRef}
                    className="h-full origin-left bg-[#0097d9]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky horizontal gliding track — card width peeks next sector clearly on mobile */}
        <div ref={viewportRef} className="mt-5 w-full overflow-x-clip pb-6 pt-3 sm:mt-6 sm:pb-8 sm:pt-4">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-4 px-5 will-change-transform sm:gap-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12"
          >
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries/${ind.id}`}
                onPointerEnter={() => setCursorLabel('EXPLORE')}
                onPointerLeave={() => setCursorLabel('')}
                className="group relative flex w-[80vw] max-w-[345px] shrink-0 flex-col overflow-hidden rounded-none border border-slate-900/14 bg-white/95 text-left shadow-[0_16px_40px_-24px_rgba(10,12,16,0.22)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#0097d9]/65 lg:w-[355px] lg:max-w-none"
              >
                {/* Top crisp cyan hairline hover accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[#0097d9] transition-transform duration-300 group-hover:scale-x-100"
                />

                {/* Viewport-safe sector photograph */}
                <div className="relative h-[clamp(135px,22vh,190px)] w-full shrink-0 overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(ind.image)}
                    alt={ind.title}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,12,16,0.16) 0%, rgba(10,12,16,0.06) 55%, rgba(10,12,16,0.5) 100%)',
                    }}
                  />
                  <span className="absolute left-3.5 top-3.5 border border-white/25 bg-[#0a0c10]/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-sm">
                    {ind.index} / 06
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.025em] text-[#0a0c10] sm:text-[1.35rem]">
                    {ind.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13.5px]">
                    {ind.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {ind.highlights.map((h) => (
                      <span
                        key={h}
                        className="border border-slate-900/12 bg-slate-900/[0.03] px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.05em] text-slate-700"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition-colors group-hover:text-[#007eb5]">
                    <span>Explore sector</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0097d9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
