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
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.delivery-grid',
          start: 'top 78%',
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
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5cc8f5]">
            <span className="h-[1px] w-8 bg-[#0097d9]" />
            Enterprise Integrations
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.85rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-white">
            Work with the tools{' '}
            <em className="text-prism [font-style:italic]">you already use</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A new workflow often needs information from an existing system. We review vendor APIs, permissions and data requirements before agreeing what a connection should do.
          </p>
        </div>
      </div>

      {/* Dual-lane infinite logo marquee */}
      <div className="marquee-wrap relative z-10 mt-12 space-y-4 overflow-hidden">
        <div className="marquee-track-left flex w-max gap-4 px-4">
          {[...rowA, ...rowA, ...rowA, ...rowA].map((item, idx) => (
            <div
              key={`a-${idx}`}
              className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-colors hover:border-white/25"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2f4f8] p-1.5">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-medium tracking-[-0.01em] text-white">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div className="marquee-track-right flex w-max gap-4 px-4">
          {[...rowB, ...rowB, ...rowB, ...rowB].map((item, idx) => (
            <div
              key={`b-${idx}`}
              className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-colors hover:border-white/25"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2f4f8] p-1.5">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-medium tracking-[-0.01em] text-white">
                {item.name}
              </span>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-6 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:px-8">
          Platform examples for project planning · Each integration depends on the available interface and agreed scope.
        </p>
      </div>

      {/* From Idea to Delivery */}
      <div className="relative z-10 mx-auto mt-24 max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
              <span className="h-[1px] w-8 bg-white/30" />
              From idea to delivery
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.45rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-white">
              A clear path.{' '}
              <em className="[font-style:italic] text-[#cbd5e1]">Every stage.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Good delivery makes the next decision easier. We keep requirements, dependencies and feedback connected as your project takes shape.
          </p>
        </div>

        <div className="delivery-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {DELIVERY_STAGES.map((stage, idx) => (
            <TiltGlassCard
              key={stage.step}
              accent={idx % 2 === 0 ? '#0097d9' : '#f2f4f8'}
              className="delivery-card flex h-full flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5cc8f5]">
                  {stage.step}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-white">
                {stage.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {stage.description}
              </p>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
