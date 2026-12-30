'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DELIVERY_STAGES, INTEGRATIONS } from '@/data/homepage';
import { TiltGlassCard } from '@/components/TiltGlassCard';

gsap.registerPlugin(ScrollTrigger);

const AMBIENT_NODES = [
  { left: '8%', top: '18%', size: 4, delay: '0s', cyan: true },
  { left: '22%', top: '34%', size: 3, delay: '1.1s', cyan: false },
  { left: '76%', top: '20%', size: 5, delay: '0.6s', cyan: true },
  { left: '89%', top: '42%', size: 3, delay: '2.2s', cyan: false },
  { left: '14%', top: '68%', size: 3, delay: '1.8s', cyan: false },
  { left: '64%', top: '76%', size: 4, delay: '0.4s', cyan: true },
  { left: '86%', top: '82%', size: 3, delay: '2.9s', cyan: false },
  { left: '36%', top: '88%', size: 4, delay: '1.4s', cyan: true },
];

export function IntegrationsDeliverySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.delivery-card', {
        y: 30,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.delivery-grid',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.orbital-entry', {
        scale: 0.94,
        opacity: 0,
        duration: 1.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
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
      className="relative z-10 overflow-x-clip pb-12 pt-28 text-[#0a0c10] sm:pb-16 sm:pt-36"
    >
      {/* Sunlit orbital station backdrop: rotating orbital rings & live satellite nodes */}
      <div aria-hidden="true" className="orbital-entry pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft daylight atmospheric radiance */}
        <div
          className="absolute left-1/2 top-[8%] h-[560px] w-[960px] -translate-x-1/2 rounded-full opacity-75 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0,151,217,0.12) 0%, rgba(186,230,253,0.18) 38%, rgba(255,255,255,0) 72%)',
          }}
        />

        {/* Concentric rotating orbital trajectories & satellite relays */}
        <svg
          viewBox="0 0 1200 900"
          className="absolute left-1/2 top-1/2 h-[112%] w-[112%] min-w-[960px] -translate-x-1/2 -translate-y-1/2"
          fill="none"
        >
          {/* Outer static meridian ellipse */}
          <ellipse
            cx="600"
            cy="450"
            rx="530"
            ry="230"
            transform="rotate(-14 600 450)"
            stroke="rgba(15,23,42,0.06)"
            strokeWidth="1"
          />

          {/* Slow outer orbital ring + cyan satellite beacon */}
          <g className="orbit-ring-slow">
            <circle
              cx="600"
              cy="450"
              r="420"
              stroke="rgba(15,23,42,0.09)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle cx="1020" cy="450" r="9" fill="rgba(0,151,217,0.22)" className="sat-ping" />
            <circle cx="1020" cy="450" r="4" fill="#0097d9" />
            <circle cx="180" cy="450" r="3" fill="#334155" />
          </g>

          {/* Counter-rotating mid orbital ring + dual relay nodes */}
          <g className="orbit-ring-mid">
            <circle
              cx="600"
              cy="450"
              r="305"
              stroke="rgba(0,151,217,0.18)"
              strokeWidth="1"
            />
            <circle cx="600" cy="145" r="8" fill="rgba(0,151,217,0.2)" className="sat-ping" />
            <circle cx="600" cy="145" r="3.5" fill="#0a0c10" />
            <rect x="596" y="751" width="8" height="8" stroke="#0097d9" strokeWidth="1" fill="#ffffff" transform="rotate(45 600 755)" />
          </g>

          {/* Inner fast sync ring */}
          <g className="orbit-ring-fast">
            <circle
              cx="600"
              cy="450"
              r="195"
              stroke="rgba(15,23,42,0.08)"
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            <circle cx="795" cy="450" r="2.8" fill="#0097d9" />
          </g>

          {/* Center subtle reticle */}
          <path d="M588 450 H612 M600 438 V462" stroke="rgba(15,23,42,0.12)" strokeWidth="1" />
        </svg>

        {/* Drifting orbital dust / satellite pips */}
        {AMBIENT_NODES.map((node, idx) => (
          <span
            key={idx}
            className={`orbit-drift absolute rounded-full ${
              node.cyan ? 'bg-[#0097d9]/55' : 'bg-slate-400/55'
            }`}
            style={{
              left: node.left,
              top: node.top,
              width: node.size,
              height: node.size,
              animationDelay: node.delay,
            }}
          />
        ))}

        {/* Corner HUD telemetry tags */}
        <span className="absolute left-6 top-28 hidden font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400 sm:block">
          + ORBITAL SYNC // DAYLIGHT
        </span>
        <span className="absolute right-6 top-28 hidden font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400 sm:block">
          API RELAY · ACTIVE +
        </span>
      </div>

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-6 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#007eb5]">
            <span className="h-[1px] w-8 bg-[#0097d9]" />
            Enterprise Integrations
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.85rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-[#0a0c10]">
            Work with the tools{' '}
            <span className="not-italic text-[#0082bd]">you already use</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A new workflow often needs information from an existing system. We review vendor APIs, permissions and data requirements before agreeing what a connection should do.
          </p>
        </div>
      </div>

      {/* Dual-lane infinite logo marquee over sunlit white space */}
      <div className="marquee-wrap relative z-10 mt-12 space-y-4 overflow-hidden">
        {/* Crisp left/right light edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[#f6f8fb] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#f6f8fb] to-transparent sm:w-28"
        />

        <div className="marquee-track-left flex w-max gap-4 px-4">
          {[...rowA, ...rowA, ...rowA, ...rowA].map((item, idx) => (
            <div
              key={`a-${idx}`}
              className="flex items-center gap-3.5 rounded-none border border-slate-900/10 bg-white/92 px-5 py-3.5 shadow-[0_10px_28px_-20px_rgba(10,12,16,0.22)] backdrop-blur-md transition-colors hover:border-[#0097d9]/50"
            >
              <span className="flex h-9 w-9 items-center justify-center bg-slate-100 p-1.5">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[#0a0c10]">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div className="marquee-track-right flex w-max gap-4 px-4">
          {[...rowB, ...rowB, ...rowB, ...rowB].map((item, idx) => (
            <div
              key={`b-${idx}`}
              className="flex items-center gap-3.5 rounded-none border border-slate-900/10 bg-white/92 px-5 py-3.5 shadow-[0_10px_28px_-20px_rgba(10,12,16,0.22)] backdrop-blur-md transition-colors hover:border-[#0097d9]/50"
            >
              <span className="flex h-9 w-9 items-center justify-center bg-slate-100 p-1.5">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[#0a0c10]">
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
            <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              <span className="h-[1px] w-8 bg-slate-400" />
              From idea to delivery
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.45rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10]">
              A clear path.{' '}
              <span className="not-italic text-slate-500">Every stage.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Good delivery makes the next decision easier. We keep requirements, dependencies and feedback connected as your project takes shape.
          </p>
        </div>

        <div className="delivery-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {DELIVERY_STAGES.map((stage, idx) => (
            <TiltGlassCard
              key={stage.step}
              tone="light"
              accent={idx % 2 === 0 ? '#0097d9' : '#0a0c10'}
              className="delivery-card flex h-full flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#007eb5]">
                  {stage.step}
                </span>
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span
                    className="sat-ping absolute inline-flex h-full w-full rounded-full bg-[#0097d9]/50"
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0097d9]" />
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10]">
                {stage.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {stage.description}
              </p>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
