'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DELIVERY_STAGES, INTEGRATIONS } from '@/data/homepage';
import { TiltGlassCard } from '@/components/TiltGlassCard';

gsap.registerPlugin(ScrollTrigger);

export function IntegrationsDeliverySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.delivery-card', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.delivery-grid',
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rowA = INTEGRATIONS.slice(0, 7);
  const rowB = INTEGRATIONS.slice(7);

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      {/* Enterprise Integrations Header */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-violet-soft">
            <span className="h-[1px] w-8 bg-violet-soft" />
            06 / Enterprise Integrations
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
            Work with the tools{' '}
            <span className="text-prism">you already use</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A new workflow often needs information from an existing system. We review vendor APIs, permissions and data requirements before agreeing what a connection should do.
          </p>
        </div>
      </div>

      {/* Dual-lane infinite kinetic logo marquee */}
      <div className="marquee-wrap relative z-10 mt-12 space-y-4 overflow-hidden">
        <div className="marquee-track-left flex w-max gap-4 px-4">
          {[...rowA, ...rowA, ...rowA, ...rowA].map((item, idx) => (
            <div
              key={`a-${idx}`}
              className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-colors hover:border-glacier/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4f5f8] p-1.5 shadow-inner">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div className="marquee-track-right flex w-max gap-4 px-4">
          {[...rowB, ...rowB, ...rowB, ...rowB].map((item, idx) => (
            <div
              key={`b-${idx}`}
              className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-colors hover:border-violet-soft/50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4f5f8] p-1.5 shadow-inner">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {item.name}
              </span>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-6 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/75 sm:px-8">
          Platform examples for project planning · Each integration depends on the available interface and agreed scope.
        </p>
      </div>

      {/* From Idea to Delivery */}
      <div className="relative z-10 mx-auto mt-28 max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-glacier">
              <span className="h-[1px] w-8 bg-glacier" />
              From idea to delivery
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              A clear path. Shared at every stage.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Good delivery makes the next decision easier. We keep requirements, dependencies and feedback connected as your project takes shape.
          </p>
        </div>

        <div className="delivery-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {DELIVERY_STAGES.map((stage, idx) => {
            const accent =
              idx === 0
                ? '#6e56ff'
                : idx === 1
                  ? '#9d8cff'
                  : idx === 2
                    ? '#3bc9f5'
                    : idx === 3
                      ? '#22f0d8'
                      : '#ff7a45';
            return (
              <TiltGlassCard
                key={stage.step}
                accent={accent}
                className="delivery-card flex h-full flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-semibold tracking-[0.2em]"
                    style={{ color: accent }}
                  >
                    {stage.step}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {stage.description}
                </p>
              </TiltGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
