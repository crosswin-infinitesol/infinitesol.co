'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/homepage';
import { useSceneStore } from '@/store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

export function IndustriesScrollGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const track = trackRef.current;
        const viewport = trackViewportRef.current;
        const section = sectionRef.current;
        if (!track || !viewport || !section) return;

        // Exact travel distance so card 06 stops cleanly aligned inside the right margin
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollAmount() + 260}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
              if (countRef.current) {
                const idx = Math.min(
                  INDUSTRIES.length,
                  Math.max(1, Math.round(self.progress * (INDUSTRIES.length - 1)) + 1)
                );
                countRef.current.textContent = `${String(idx).padStart(2, '0')} / ${String(INDUSTRIES.length).padStart(2, '0')}`;
              }
            },
          },
        });

        // Recalculate pin bounds after route paint & fonts settle
        const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(raf);
      }
    );

    return () => {
      mm.revert();
      setCursorLabel('');
    };
  }, [setCursorLabel]);

  return (
    <section
      ref={sectionRef}
      id="industries-gallery"
      aria-label="Select your industry"
      className="relative z-10 flex w-full flex-col justify-center pb-14 pt-20 lg:h-[100dvh] lg:min-h-[540px] lg:pb-8 lg:pt-24"
    >
      {/* Section Header — always clears the fixed floating navbar */}
      <div className="mx-auto w-full max-w-6xl shrink-0 px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
              <span className="h-[1px] w-8 bg-[#0097d9]" />
              Sector solutions
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-medium uppercase leading-[1.04] tracking-[-0.03em] text-[#0a0c10]">
              Select your <span className="not-italic text-[#0082bd]">industry</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              <span className="hidden lg:inline">Keep scrolling to glide →</span>
              <span className="lg:hidden">Swipe to explore sectors →</span>
            </p>
            {/* Inline section progress track (desktop pinned glide only) */}
            <div className="hidden items-center gap-3 lg:flex">
              <span
                ref={countRef}
                className="font-mono text-[10px] font-semibold tabular-nums tracking-[0.18em] text-[#007eb5]"
              >
                01 / 06
              </span>
              <div className="h-[2px] w-36 bg-slate-900/12">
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

      {/* Pinned horizontal gallery on desktop; smooth snap-scroll strip on mobile/tablet */}
      <div
        ref={trackViewportRef}
        className="mt-5 w-full overflow-x-auto pb-6 pt-3 snap-x snap-mandatory lg:mt-6 lg:overflow-x-clip lg:pb-8 lg:pt-4"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-5 px-6 sm:gap-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12 will-change-transform"
        >
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.id}
              href={`/industries/${ind.id}`}
              onPointerEnter={() => setCursorLabel('EXPLORE')}
              onPointerLeave={() => setCursorLabel('')}
              className="group relative flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-none border border-slate-900/14 bg-white/95 text-left shadow-[0_16px_40px_-24px_rgba(10,12,16,0.22)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#0097d9]/65 sm:w-[345px] lg:w-[355px]"
            >
              {/* Top crisp cyan hairline hover accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[#0097d9] transition-transform duration-300 group-hover:scale-x-100"
              />

              {/* Viewport-safe aspect-ratio sector photograph (never cuts off on short laptops) */}
              <div className="relative h-[clamp(125px,21vh,188px)] w-full shrink-0 overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ind.image}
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
    </section>
  );
}
