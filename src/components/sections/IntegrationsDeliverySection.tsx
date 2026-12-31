'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DELIVERY_STAGES } from '@/data/homepage';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { TiltGlassCard } from '@/components/TiltGlassCard';
import { useSceneStore } from '@/store/useSceneStore';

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
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const grid = sectionRef.current?.querySelector('.delivery-grid');
      const gridAlreadyPassed =
        grid instanceof HTMLElement &&
        grid.getBoundingClientRect().top < window.innerHeight * 0.92;

      if (!gridAlreadyPassed) {
        gsap.from('.delivery-card', {
          y: 30,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.delivery-grid',
            start: 'top 85%',
            once: true,
          },
        });
      }

      const sectionAlreadyPassed =
        sectionRef.current &&
        sectionRef.current.getBoundingClientRect().top < window.innerHeight * 0.92;

      if (!sectionAlreadyPassed) {
        gsap.from('.orbital-entry', {
          scale: 0.94,
          opacity: 0,
          duration: 1.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-engineering"
      className="relative z-10 overflow-x-clip pb-12 pt-28 text-[#0a0c10] sm:pb-16 sm:pt-36"
    >
      {/* Sunlit orbital station backdrop: rotating orbital rings & live satellite nodes */}
      <div aria-hidden="true" className="orbital-entry pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[8%] h-[560px] w-[960px] -translate-x-1/2 rounded-full opacity-75 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0,151,217,0.12) 0%, rgba(186,230,253,0.18) 38%, rgba(255,255,255,0) 72%)',
          }}
        />

        <svg
          viewBox="0 0 1200 900"
          className="absolute left-1/2 top-1/2 h-[112%] w-[112%] min-w-[960px] -translate-x-1/2 -translate-y-1/2"
          fill="none"
        >
          <ellipse
            cx="600"
            cy="450"
            rx="530"
            ry="230"
            transform="rotate(-14 600 450)"
            stroke="rgba(15,23,42,0.06)"
            strokeWidth="1"
          />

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

          <path d="M588 450 H612 M600 438 V462" stroke="rgba(15,23,42,0.12)" strokeWidth="1" />
        </svg>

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
      </div>

      {/* AI-Native Software Delivery — links directly to the 5 dedicated SEO pages */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span className="h-[1px] w-8 bg-[#0097d9]" />
              Modern AI Engineering
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,8.4vw,3.85rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2.2rem,4.6vw,3.85rem)] sm:leading-[1.02]">
              AI-Native{' '}
              <span className="not-italic text-[#0082bd]">Software Delivery</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15.5px] leading-[1.62] text-slate-600 sm:text-sm sm:leading-relaxed">
            Contract-first specifications, disciplined AI-DLC delivery, and evaluated agentic workflows engineered for real production teams.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_SERVICE_PAGES.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              onPointerEnter={() => setCursorLabel('EXPLORE')}
              onPointerLeave={() => setCursorLabel('')}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-none border border-slate-900/12 bg-white/96 p-6 text-left shadow-[0_12px_32px_-22px_rgba(10,12,16,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0097d9]/55 md:bg-white/92 md:backdrop-blur-md ${
                idx === AI_SERVICE_PAGES.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#0097d9] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007eb5] sm:text-[10px]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400 sm:text-[10px]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10] sm:text-xl">
                  {item.label}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-600 sm:mt-2 sm:text-[13px] sm:leading-relaxed">
                  {item.page.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-900/10 pt-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition-colors group-hover:text-[#007eb5] sm:text-[10px]">
                <span>Explore approach</span>
                <ArrowUpRight className="h-4 w-4 text-[#0097d9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* AI-Driven Development */}
      <div className="relative z-10 mx-auto mt-24 max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span className="h-[1px] w-8 bg-[#0097d9]" />
              AI-driven development
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.15rem,7.8vw,3.45rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2.1rem,4.2vw,3.45rem)]">
              Built with AI.{' '}
              <span className="not-italic text-[#0082bd]">Guided by engineers.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15.5px] leading-[1.62] text-slate-600 sm:text-sm sm:leading-relaxed">
            AI accelerates discovery, specs, coding and verification across every cycle — while engineers stay accountable for architecture, security and release decisions.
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
                <span className="font-mono text-[13px] font-semibold tracking-[0.2em] text-[#007eb5] sm:text-xs">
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
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10] sm:text-lg">
                {stage.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-slate-600 sm:text-xs sm:leading-relaxed">
                {stage.description}
              </p>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
