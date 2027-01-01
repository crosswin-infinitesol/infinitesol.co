'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DELIVERY_STAGES } from '@/data/homepage';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { assetPath } from '@/lib/utils';
import { RevealItem, RevealLine, useRevealOnView } from '@/components/EditorialReveal';
import { useSceneStore } from '@/store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

const STAGE_BACK_IMAGES: Record<string, string> = {
  '01': '/images/card-01-inception-back.jpg',
  '02': '/images/card-02-architecture-back.jpg',
  '03': '/images/card-03-security-back.jpg',
  '04': '/images/card-04-build-back.jpg',
  '05': '/images/card-05-release-back.jpg',
};

const FLIP_WINDOWS: [number, number][] = [
  [0.06, 0.24],
  [0.22, 0.40],
  [0.38, 0.56],
  [0.54, 0.72],
  [0.70, 0.88],
];

function clamp(v: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, v));
}

function smoothstep(v: number) {
  const x = clamp(v);
  return x * x * (3 - 2 * x);
}

/** Crisp geometric block glyph marks inspired by playing-card corner pips. */
function StagePixelMark({
  step,
  variant = 'light',
}: {
  step: string;
  variant?: 'light' | 'dark';
}) {
  const main = variant === 'dark' ? '#eef4fa' : '#0a0c10';
  const accent = variant === 'dark' ? '#5cc8f5' : '#0097d9';

  switch (step) {
    case '01':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="12" height="5" fill={main} />
          <rect x="3" y="8" width="5" height="5" fill={main} />
          <rect x="8" y="10" width="13" height="4" fill={main} />
          <rect x="16" y="14" width="5" height="7" fill={main} />
          <rect x="3" y="16" width="10" height="5" fill={accent} />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="8" y="3" width="13" height="5" fill={main} />
          <rect x="3" y="8" width="5" height="8" fill={main} />
          <rect x="8" y="16" width="13" height="5" fill={main} />
          <rect x="15" y="10" width="4" height="4" fill={accent} />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="4" y="3" width="16" height="4" fill={main} />
          <rect x="4" y="7" width="4" height="7" fill={main} />
          <rect x="16" y="7" width="4" height="7" fill={main} />
          <rect x="10" y="9" width="4" height="4" fill={accent} />
          <rect x="6" y="14" width="12" height="4" fill={main} />
          <rect x="9.5" y="18" width="5" height="3" fill={main} />
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="8" height="18" fill={main} />
          <rect x="11" y="3" width="10" height="7" fill={main} />
          <rect x="11" y="13" width="10" height="4" fill={accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="14" height="5" fill={main} />
          <rect x="16" y="3" width="5" height="12" fill={main} />
          <rect x="3" y="10" width="5" height="11" fill={main} />
          <rect x="8" y="16" width="9" height="5" fill={accent} />
        </svg>
      );
  }
}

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
  const { ref: aiHeaderRef, visible: aiHeaderVisible } = useRevealOnView<HTMLDivElement>();
  const { ref: devHeaderRef, visible: devHeaderVisible } = useRevealOnView<HTMLDivElement>();
  const runwayRef = useRef<HTMLDivElement>(null);
  const flipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wavePathRef = useRef<SVGPathElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mobileRevealed, setMobileRevealed] = useState<boolean[]>(() =>
    DELIVERY_STAGES.map(() => false)
  );
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesk = window.matchMedia('(min-width: 1024px)');
    const sync = () => {
      setReducedMotion(mqReduce.matches);
      setIsDesktop(mqDesk.matches);
    };
    sync();
    mqReduce.addEventListener('change', sync);
    mqDesk.addEventListener('change', sync);
    return () => {
      mqReduce.removeEventListener('change', sync);
      mqDesk.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

  // Desktop (>= 1024px): smooth sticky scroll-scrubbed sequential 3D card flip (reversible).
  useEffect(() => {
    if (reducedMotion || !isDesktop) {
      if (reducedMotion) {
        flipRefs.current.forEach((el) => {
          if (el) el.style.transform = 'rotateY(0deg)';
        });
        if (wavePathRef.current) wavePathRef.current.style.strokeDashoffset = '0';
      }
      return;
    }

    let raf = 0;
    let cachedMaxScroll = 1;
    let lastWave = '';
    const lastCardTransform = DELIVERY_STAGES.map(() => '');
    const smoothT = DELIVERY_STAGES.map(() => 0);

    const syncRunwaySize = () => {
      const runway = runwayRef.current;
      if (runway) {
        cachedMaxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
      }
    };
    syncRunwaySize();

    const tick = () => {
      raf = 0;
      const runway = runwayRef.current;
      if (!runway) return;

      const rect = runway.getBoundingClientRect();
      const p = clamp(-rect.top / cachedMaxScroll, 0, 1);

      let totalReveal = 0;
      let needsAnotherFrame = false;

      DELIVERY_STAGES.forEach((_, idx) => {
        const el = flipRefs.current[idx];
        if (!el) return;
        const [start, end] = FLIP_WINDOWS[idx];
        const targetT = smoothstep((p - start) / (end - start));

        const diff = targetT - smoothT[idx];
        if (Math.abs(diff) < 0.002) {
          smoothT[idx] = targetT;
        } else {
          smoothT[idx] += diff * 0.22;
          needsAnotherFrame = true;
        }
        const t = smoothT[idx];
        totalReveal += t;

        const deg = (1 - t) * 180;
        const liftY = -Math.sin(t * Math.PI) * 14;
        const scale = 1 + Math.sin(t * Math.PI) * 0.03;
        const nextTransform = `translate3d(0, ${liftY.toFixed(1)}px, 0) rotateY(${deg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        if (nextTransform !== lastCardTransform[idx]) {
          lastCardTransform[idx] = nextTransform;
          el.style.transform = nextTransform;
        }
      });

      // Smoothly draw the sweeping orbital wave ribbon behind cards as 01 -> 05 reveal
      if (wavePathRef.current) {
        const ribbonProgress = clamp(totalReveal / DELIVERY_STAGES.length, 0, 1);
        const nextDash = (1 - ribbonProgress).toFixed(4);
        if (nextDash !== lastWave) {
          lastWave = nextDash;
          wavePathRef.current.style.strokeDashoffset = nextDash;
        }
      }

      if (needsAnotherFrame) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      syncRunwaySize();
      wake();
    };

    tick();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', onResize);
    };
  }, [isDesktop, reducedMotion]);

  // Mobile (< 1024px): natural one-by-one 3D flip as each card enters view (no sticky pin).
  useEffect(() => {
    if (reducedMotion || isDesktop) return;
    const observers: IntersectionObserver[] = [];

    sceneRefs.current.forEach((node, idx) => {
      if (!node) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setMobileRevealed((prev) => {
                if (prev[idx]) return prev;
                const next = [...prev];
                next[idx] = true;
                return next;
              });
              io.disconnect();
            }
          });
        },
        { threshold: 0.28, rootMargin: '0px 0px -6% 0px' }
      );
      io.observe(node);
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, [isDesktop, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="ai-engineering"
      className="relative z-10 overflow-x-clip pb-12 pt-28 text-[#0a0c10] sm:pb-16 sm:pt-36"
    >
      {/* Sunlit orbital station backdrop: rotating orbital rings & live satellite nodes */}
      <div aria-hidden="true" className="orbital-entry pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[2%] h-[680px] w-[1120px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(0,151,217,0.11) 0%, rgba(186,230,253,0.16) 40%, rgba(255,255,255,0) 100%)',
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
        <div
          ref={aiHeaderRef}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span
                className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                  aiHeaderVisible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span
                className={`transition-all duration-500 ease-out ${
                  aiHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                Modern AI Engineering
              </span>
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,8.4vw,3.85rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2.2rem,4.6vw,3.85rem)] sm:leading-[1.02]">
              <RevealLine visible={aiHeaderVisible} delayMs={60}>
                AI-Native
              </RevealLine>
              <RevealLine visible={aiHeaderVisible} delayMs={170} className="not-italic text-[#0082bd]">
                Software Delivery
              </RevealLine>
            </h2>
          </div>
          <p
            className={`max-w-sm text-[15.5px] leading-[1.62] text-slate-600 transition-all duration-700 ease-out delay-150 sm:text-sm sm:leading-relaxed ${
              aiHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            Contract-first specifications, disciplined AI-DLC delivery, and evaluated agentic workflows engineered for real production teams.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_SERVICE_PAGES.map((item, idx) => (
            <RevealItem
              key={item.slug}
              index={idx}
              className={`h-full ${
                idx === AI_SERVICE_PAGES.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <Link
                href={`/services/${item.slug}`}
                onPointerEnter={() => setCursorLabel('EXPLORE')}
                onPointerLeave={() => setCursorLabel('')}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-none border border-slate-900/12 bg-white/96 p-6 text-left shadow-[0_12px_32px_-22px_rgba(10,12,16,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0097d9]/55"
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
            </RevealItem>
          ))}
        </div>
      </div>

      {/* AI-Driven Development — Sticky Scroll-Scrubbed 3D Flip Deck (Desktop) / One-by-One Reveal (Mobile) */}
      <div
        ref={runwayRef}
        className={`relative z-10 mt-24 ${reducedMotion ? 'lg:h-auto' : 'lg:h-[260svh]'}`}
      >
        <div
          className={
            reducedMotion
              ? ''
              : 'lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-8'
          }
        >
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
            <div
              ref={devHeaderRef}
              className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
            >
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
                  <span
                    className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                      devHeaderVisible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                  <span
                    className={`transition-all duration-500 ease-out ${
                      devHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`}
                  >
                    AI-driven development
                  </span>
                </span>
                <h2 className="mt-4 font-display text-[clamp(2.15rem,7.8vw,3.45rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2.1rem,4.2vw,3.45rem)]">
                  <RevealLine visible={devHeaderVisible} delayMs={60}>
                    Built with AI.
                  </RevealLine>
                  <RevealLine visible={devHeaderVisible} delayMs={170} className="not-italic text-[#0082bd]">
                    Guided by engineers.
                  </RevealLine>
                </h2>
              </div>
              <p
                className={`max-w-sm text-[15.5px] leading-[1.62] text-slate-600 transition-all duration-700 ease-out delay-150 sm:text-sm sm:leading-relaxed ${
                  devHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                AI accelerates discovery, specs, coding and verification across every cycle — while engineers stay accountable for architecture, security and release decisions.
              </p>
            </div>
          </div>

          <div className="relative mx-auto mt-10 w-full max-w-[1480px] px-6 sm:px-8 lg:mt-11">
            {/* Desktop sweeping curved orbital wave ribbon drifting organically behind all 5 cards */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1400 260"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-x-6 top-1/2 z-0 hidden h-[260px] w-[calc(100%+3rem)] -translate-y-1/2 overflow-visible lg:block"
              fill="none"
            >
              {/* Soft wide silver-slate background ribbon (echoing the Lusion sweeping arc) */}
              <path
                d="M -20 130 C 170 18, 320 238, 520 124 S 880 18, 1100 138 S 1300 222, 1420 104"
                stroke="rgba(15,23,42,0.07)"
                strokeWidth="18"
                strokeLinecap="round"
              />
              {/* Delicate dashed orbital companion echo */}
              <path
                d="M -20 152 C 170 40, 320 260, 520 146 S 880 40, 1100 160 S 1300 244, 1420 126"
                stroke="rgba(0,151,217,0.18)"
                strokeWidth="1"
                strokeDasharray="4 9"
              />
              {/* Scroll-scrubbed cyan orbital thread drawing behind each card as it flips open */}
              <path
                ref={wavePathRef}
                pathLength="1"
                d="M -20 130 C 170 18, 320 238, 520 124 S 880 18, 1100 138 S 1300 222, 1420 104"
                stroke="#0097d9"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeOpacity="0.82"
                strokeDasharray="1"
                strokeDashoffset={reducedMotion ? 0 : 1}
              />
            </svg>

            {/* Mobile subtle continuous vertical dashed thread behind stacked cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-8 left-1/2 z-0 w-px -translate-x-1/2 border-l border-dashed border-[#0097d9]/28 sm:hidden"
            />

            <div className="delivery-grid relative z-10 grid gap-5 pb-4 pt-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {DELIVERY_STAGES.map((stage, idx) => {
                const isSecurity = stage.step === '03';
                const mobileOpen = reducedMotion || mobileRevealed[idx];
                return (
                  <div
                    key={stage.step}
                    ref={(el) => {
                      sceneRefs.current[idx] = el;
                    }}
                    className="flip-scene relative h-full"
                  >
                    {/* Outer wave wrapper (GPU translate/tilt) separated from 3D flip inner */}
                    <div
                      className="stage-card-wave relative z-10 h-full"
                      style={{ animationDelay: `${idx * -0.82}s` }}
                    >
                      <div
                        ref={(el) => {
                          flipRefs.current[idx] = el;
                        }}
                        className="flip-card-inner h-full"
                        style={
                          isDesktop && !reducedMotion
                            ? { transform: 'rotateY(180deg)' }
                            : {
                                transform: mobileOpen ? 'rotateY(0deg)' : 'rotateY(180deg)',
                                transition: reducedMotion
                                  ? 'none'
                                  : 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1)',
                              }
                        }
                      >
                        {/* FRONT FACE — Crisp sunlit Lusion playing card (solid bg-white, zero blur) */}
                        <article
                          className={`flip-face relative flex h-full flex-col justify-between rounded-[14px] border bg-white px-5 py-6 text-[#0a0c10] shadow-[0_18px_40px_-24px_rgba(10,12,16,0.22)] transition-colors duration-300 sm:px-6 sm:py-7 ${
                            isSecurity
                              ? 'border-[#0097d9]/40 hover:border-[#0097d9]/80'
                              : 'border-slate-900/14 hover:border-[#0097d9]/65'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] text-[#007eb5]">
                                  {stage.step}
                                </span>
                                <span className="mt-1 block whitespace-nowrap font-display text-[14.5px] font-semibold uppercase leading-none tracking-[0.04em] text-[#0a0c10] sm:text-[15px]">
                                  {stage.shortLabel}
                                </span>
                              </div>
                              <StagePixelMark step={stage.step} variant="light" />
                            </div>

                            <h3 className="mt-4 font-display text-[13.5px] font-medium leading-snug tracking-[-0.01em] text-slate-500">
                              {stage.title}
                            </h3>

                            <ul className="mt-4">
                              {stage.points.map((point) => (
                                <li
                                  key={point}
                                  className="card-dot-rule py-3.5 text-[13.5px] font-medium leading-snug text-[#0a0c10]"
                                >
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div
                            aria-hidden="true"
                            className="mt-6 flex rotate-180 items-start justify-between gap-2 opacity-90"
                          >
                            <div className="min-w-0">
                              <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] text-[#007eb5]">
                                {stage.step}
                              </span>
                              <span className="mt-1 block whitespace-nowrap font-display text-[14.5px] font-semibold uppercase leading-none tracking-[0.04em] text-[#0a0c10] sm:text-[15px]">
                                {stage.shortLabel}
                              </span>
                            </div>
                            <StagePixelMark step={stage.step} variant="light" />
                          </div>
                        </article>

                        {/* BACK FACE — Bespoke sci-fi orbital artwork matched across all 5 stages */}
                        <div
                          aria-hidden="true"
                          className={`flip-face flip-face-back overflow-hidden rounded-[14px] border bg-[#070a10] text-white shadow-[0_20px_46px_-22px_rgba(10,12,16,0.45)] ${
                            isSecurity ? 'border-[#5cc8f5]/45' : 'border-white/15'
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={assetPath(STAGE_BACK_IMAGES[stage.step])}
                            alt=""
                            loading="eager"
                            decoding="async"
                            className="h-full w-full object-cover object-center"
                          />
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(6,8,14,0.72) 0%, rgba(6,8,14,0.04) 24%, rgba(6,8,14,0) 70%, rgba(6,8,14,0.8) 100%)',
                            }}
                          />
                          <div className="pointer-events-none absolute inset-3 flex flex-col justify-between border border-white/14 p-3.5 sm:inset-3.5 sm:p-4">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="block font-mono text-[10px] font-semibold tracking-[0.22em] text-[#5cc8f5]">
                                  {stage.step}
                                </span>
                                <span className="mt-1 block whitespace-nowrap font-display text-[13px] font-semibold uppercase leading-none tracking-[0.06em] text-white/95">
                                  {stage.shortLabel}
                                </span>
                              </div>
                              <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#5cc8f5] shadow-[0_0_8px_rgba(92,200,245,0.9)]" />
                            </div>

                            <div className="flex items-center justify-between border-t border-white/16 pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-slate-200/85">
                              <span>STEP {stage.step}</span>
                              <span className="font-semibold text-[#5cc8f5]">SCROLL</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
