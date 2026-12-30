'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { WORLD_BEATS } from '@/data/worlds';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import { MagneticButton } from './MagneticButton';
import { scrollToWorld } from './SmoothScrollProvider';

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

export function ScrollWorldStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRefs = useRef<(HTMLElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const [activeWorld, setActiveWorld] = useState(0);
  const [pct, setPct] = useState(0);

  const openDrawer = useSceneStore((s) => s.openDrawer);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const setActiveChapter = useSceneStore((s) => s.setActiveChapter);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastActive = 0;
    let lastPct = -1;

    const update = () => {
      const stage = stageRef.current;
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
        const raw = clamp(-rect.top / maxScroll, 0, 1);

        scrollTelemetry.targetFlightProgress = raw;
        scrollTelemetry.inDock = rect.bottom < window.innerHeight * 0.85;

        if (reduce) {
          scrollTelemetry.flightProgress = raw;
        }

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${raw})`;
        }

        if (hintRef.current) {
          hintRef.current.style.opacity = String(clamp(1 - raw * 10, 0, 1));
        }

        if (railRef.current) {
          const railVis = clamp((rect.bottom - window.innerHeight * 0.35) / 280, 0, 1);
          railRef.current.style.opacity = String(railVis);
          railRef.current.style.pointerEvents = railVis > 0.2 ? 'auto' : 'none';
        }

        const nextPct = Math.round(raw * 100);
        if (nextPct !== lastPct) {
          lastPct = nextPct;
          setPct(nextPct);
        }

        const n = WORLD_BEATS.length;
        const scaled = raw * (n - 1);
        const nearest = clamp(Math.round(scaled), 0, n - 1);
        if (nearest !== lastActive) {
          lastActive = nearest;
          setActiveWorld(nearest);
          setActiveChapter(nearest);
        }

        copyRefs.current.forEach((el, i) => {
          if (!el) return;
          const dist = Math.abs(scaled - i);
          let op = 0;
          if (i === 0) {
            op = smooth(1 - scaled / 0.56);
          } else if (i === n - 1) {
            op = smooth(1 - Math.max(0, n - 1 - scaled) / 0.52);
          } else {
            op = smooth(1 - dist / 0.54);
          }
          el.style.opacity = String(op);
          el.style.pointerEvents = op > 0.45 ? 'auto' : 'none';
          if (!reduce) {
            const offset = (scaled - i) * -32;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          }
        });
      }

      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [setActiveChapter]);

  return (
    <>
      {/* Top glowing scroll progress bar */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-slate-900/[0.06]">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-[#0b66e4] via-[#0284c7] to-[#0891b2]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Right-side route rail */}
      <aside
        ref={railRef}
        aria-label="Scene chapters"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 transition-opacity duration-300 md:flex lg:right-6"
      >
        <span className="mb-1 rounded-full border border-slate-900/10 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#0b66e4] backdrop-blur-md">
          {String(pct).padStart(2, '0')}%
        </span>
        {WORLD_BEATS.map((beat, idx) => {
          const isActive = idx === activeWorld;
          return (
            <button
              key={beat.id}
              type="button"
              onClick={() => scrollToWorld(idx)}
              aria-label={`Jump to ${beat.label}`}
              className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 border-slate-900/12 bg-white/90 text-[#0e1320] opacity-100 shadow-sm'
                    : 'translate-x-2 border-transparent bg-transparent text-slate-600 opacity-0 group-hover:translate-x-0 group-hover:border-slate-900/10 group-hover:bg-white/80 group-hover:opacity-100'
                }`}
              >
                {beat.index} · {beat.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-5 w-1.5 shadow-[0_0_12px_rgba(11,102,228,0.45)]'
                    : 'h-2 w-2 bg-slate-900/22 group-hover:bg-slate-900/55'
                }`}
                style={{
                  backgroundColor: isActive ? beat.accent : undefined,
                }}
              />
            </button>
          );
        })}
      </aside>

      {/* Main 6-Scene Continuous Photographic Flight Stage */}
      <section
        ref={stageRef}
        id="flight-stage"
        aria-label="InfiniteSol visual showcase"
        className="relative z-10 w-full"
        style={{ height: `${WORLD_BEATS.length * 125}vh` }}
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {WORLD_BEATS.map((beat, idx) => {
            const isHero = idx === 0;
            const isRight = beat.align === 'right';
            const isCenter = beat.align === 'center';

            return (
              <article
                key={beat.id}
                ref={(el) => {
                  copyRefs.current[idx] = el;
                }}
                style={{
                  opacity: isHero ? 1 : 0,
                  pointerEvents: isHero ? 'auto' : 'none',
                }}
                className={`absolute inset-x-0 flex h-full items-end px-5 pb-[calc(4.8rem+env(safe-area-inset-bottom))] sm:px-10 md:items-center md:pb-0 ${
                  isCenter
                    ? 'justify-center text-center'
                    : isRight
                      ? 'justify-start md:justify-end'
                      : 'justify-start'
                }`}
              >
                {/* Crisp translucent pearl glass frame so typography pops cleanly over EVERY bright/detailed photo */}
                <div
                  className={`glass-panel relative w-full max-w-[520px] rounded-[2rem] p-7 sm:p-9 ${
                    isCenter
                      ? 'flex flex-col items-center'
                      : isRight
                        ? 'md:mr-14 lg:mr-20'
                        : 'md:ml-4 lg:ml-10'
                  }`}
                >
                  {/* Number + Eyebrow */}
                  <div
                    className={`mb-5 inline-flex items-center gap-3 rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 ${
                      isCenter ? 'mx-auto' : ''
                    }`}
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#0e1320]">
                      {beat.index} / 06
                    </span>
                    <span className="h-3 w-[1px] bg-slate-900/15" />
                    <span
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: beat.accent }}
                    >
                      {beat.eyebrow}
                    </span>
                  </div>

                  {isHero ? (
                    <h1 className="font-display text-[clamp(2.25rem,4.7vw,3.9rem)] font-bold leading-[1.01] tracking-[-0.04em] text-[#0e1320]">
                      {beat.title.split('your business')[0]}
                      <span className="text-prism">your business works</span>
                    </h1>
                  ) : (
                    <h2 className="font-display text-[clamp(1.95rem,3.9vw,3.15rem)] font-bold leading-[1.04] tracking-[-0.038em] text-[#0e1320]">
                      {beat.title}
                    </h2>
                  )}

                  <p
                    className={`mt-4 max-w-[44ch] text-sm leading-relaxed text-slate-600 sm:text-[1.02rem] ${
                      isCenter ? 'mx-auto' : ''
                    }`}
                  >
                    {beat.body}
                  </p>

                  {/* Tags */}
                  <div
                    className={`mt-5 flex flex-wrap gap-2 ${
                      isCenter ? 'justify-center' : ''
                    }`}
                  >
                    {beat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isHero && (
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <MagneticButton
                        variant="primary"
                        cursorHint="BRIEF"
                        onClick={() => setBriefOpen(true)}
                      >
                        Start a conversation
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton
                        variant="ghost"
                        cursorHint="EXPLORE"
                        onClick={() => scrollToWorld(1)}
                      >
                        <Sparkles className="h-4 w-4 text-[#0b66e4]" />
                        Take the tour
                      </MagneticButton>
                    </div>
                  )}

                  {beat.quickActions && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {beat.quickActions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => openDrawer(act.drawer)}
                          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-900/12 bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#0e1320] shadow-sm transition hover:-translate-y-0.5 hover:border-[#0b66e4]/45"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: act.accent }}
                          />
                          <span>{act.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-[#0b66e4]" />
                        </button>
                      ))}
                    </div>
                  )}

                  {idx === WORLD_BEATS.length - 1 && (
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <MagneticButton
                        variant="primary"
                        cursorHint="BRIEF"
                        onClick={() => setBriefOpen(true)}
                      >
                        Open project brief builder
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton
                        variant="ghost"
                        cursorHint="DOWN"
                        onClick={() => {
                          const dock = document.getElementById('integrations');
                          dock?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Ecosystem &amp; stack ↓
                      </MagneticButton>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {/* Scroll wheel hint */}
          <div
            ref={hintRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(1.4rem+env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/75 px-4 py-2 text-slate-700 shadow-sm backdrop-blur-md transition-opacity duration-300"
          >
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em]">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
