'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/homepage';
import { useSceneStore } from '@/store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const openDrawer = useSceneStore((s) => s.openDrawer);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount()) + 400}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden py-24 lg:py-0"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-glacier">
              <span className="h-[1px] w-8 bg-glacier" />
              04 / Industries
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
              Software shaped around{' '}
              <span className="text-prism">how your industry works</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="hidden lg:inline">Keep scrolling to glide →</span>
            <span className="lg:hidden">Swipe to explore sectors →</span>
          </p>
        </div>
      </div>

      {/* Pinned horizontal gallery on desktop, smooth scroll strip on mobile */}
      <div className="relative z-10 mt-12 w-full overflow-x-auto pb-4 lg:overflow-visible lg:pb-0">
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-24"
        >
          {INDUSTRIES.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => openDrawer(ind.drawer)}
              onPointerEnter={() => setCursorLabel('VIEW')}
              onPointerLeave={() => setCursorLabel('')}
              className="group relative flex h-[430px] w-[300px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0a0c19] text-left transition-all duration-500 hover:-translate-y-2 hover:border-white/30 sm:h-[470px] sm:w-[360px]"
            >
              {/* Atmospheric industry photo graded into obsidian-violet palette */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={ind.image}
                  alt={ind.title}
                  fill
                  sizes="360px"
                  className="object-cover opacity-65 saturate-50 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-95 group-hover:saturate-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-55"
                  style={{
                    background: `linear-gradient(180deg, rgba(6,6,12,0.2) 0%, ${ind.accent}35 55%, #0a0c19 100%)`,
                  }}
                />
                <span className="absolute left-5 top-5 rounded-full border border-white/18 bg-[#06060c]/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ink backdrop-blur-md">
                  {ind.index} / 06
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  {ind.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {ind.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ind.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] text-ink/75"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-xs font-semibold"
                  style={{ color: ind.accent }}
                >
                  <span>Explore sector</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
