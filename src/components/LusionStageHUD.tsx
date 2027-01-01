'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORLD_BEATS } from '@/data/worlds';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import {
  animateScrollToY,
  cancelScrollAnimation,
  easeInOutQuad,
  linearEasing,
  scrollToSection,
  scrollToWorld,
} from './SmoothScrollProvider';
import { CipherText } from './CipherText';

function clamp(x: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x));
}
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

const COMPLEMENT_LINES = [
  { top: 'EXPLORE', bottom: 'OUR CRAFT' },
  { top: 'SOLID', bottom: 'FOUNDATIONS' },
  { top: 'DESIGN &', bottom: 'ENGINEERING' },
  { top: 'GLOBAL', bottom: 'REACH' },
  { top: 'APPLIED', bottom: 'INTELLIGENCE' },
  { top: 'NICE TO', bottom: 'BUILD WITH YOU' },
];

export function LusionStageHUD() {
  const stageRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const crossRef = useRef<HTMLDivElement>(null);
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [activeWorld, setActiveWorld] = useState(0);

  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const setActiveChapter = useSceneStore((s) => s.setActiveChapter);
  const preloaderDone = useSceneStore((s) => s.preloaderDone);
  const currentStepRef = useRef(0);
  const lockStepRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Strict 1-step-per-gesture scroll locking across the 6 hero chapters (wheel, trackpad, touch, keyboard).
  // No matter how fast the user scrolls or flicks, each gesture advances strictly ONE image at a time.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const getMetrics = () => {
      const stage = stageRef.current;
      if (!stage) return null;
      const top = stage.offsetTop;
      const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
      return { top, maxScroll, end: top + maxScroll };
    };

    const isModalOpen = () =>
      Boolean(document.querySelector('[aria-modal="true"]')) ||
      document.documentElement.style.overflow === 'hidden';

    const lockFor = (ms: number) => {
      lockStepRef.current = true;
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      lockTimerRef.current = setTimeout(() => {
        lockStepRef.current = false;
        lockTimerRef.current = null;
      }, ms);
    };

    const step = (dir: 1 | -1) => {
      const m = getMetrics();
      if (!m) return;
      const n = WORLD_BEATS.length;
      const curr = clamp(Math.round(((window.scrollY - m.top) / m.maxScroll) * (n - 1)), 0, n - 1);
      const base = lockStepRef.current ? currentStepRef.current : curr;
      const next = base + dir;

      if (next < 0) {
        currentStepRef.current = 0;
        animateScrollToY(m.top, 0.4, easeInOutQuad);
        lockFor(420);
        return;
      }

      if (next >= n) {
        // Release smoothly from 06 / 06 into #light-dock (normal scrolling resumes there)
        currentStepRef.current = n - 1;
        lockFor(800);
        const dock = document.getElementById('ai-engineering');
        if (dock) {
          animateScrollToY(dock.getBoundingClientRect().top + window.scrollY, 0.78, easeInOutQuad);
        } else {
          animateScrollToY(m.end + window.innerHeight, 0.78, easeInOutQuad);
        }
        return;
      }

      currentStepRef.current = next;
      // Linear scroll feeds a single smoothstep curve in OrbitScrollWorldHost:
      // immediate frame-1 response, full ~410ms even dissolve, crisp unlock right on arrival.
      lockFor(700);
      const targetY = m.top + (next / (n - 1)) * m.maxScroll;
      animateScrollToY(targetY, 0.68, linearEasing);
    };

    let lastWheelAt = 0;
    const onWheel = (e: WheelEvent) => {
      if (isModalOpen()) return;
      const m = getMetrics();
      if (!m) return;

      const y = window.scrollY;
      // Only lock strictly while inside the 6-chapter flight stage
      const inStage = y <= m.end + 18;
      if (!inStage) return;

      // Ignore tiny sub-pixel trackpad noise
      if (Math.abs(e.deltaY) < 6) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      const gap = now - lastWheelAt;
      lastWheelAt = now;

      // Absorb fast wheel spins & decaying trackpad inertia tails
      if (lockStepRef.current) return;
      if (gap < 90 && Math.abs(e.deltaY) < 28) return;

      step(e.deltaY > 0 ? 1 : -1);
    };

    let touchStartY = 0;
    let swipedThisGesture = false;
    let touchActiveInStage = false;

    const onTouchStart = (e: TouchEvent) => {
      if (isModalOpen()) {
        touchActiveInStage = false;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('header, nav, [role="dialog"], [aria-modal="true"], a, button')) {
        touchActiveInStage = false;
        return;
      }
      const m = getMetrics();
      if (!m || e.touches.length !== 1) {
        touchActiveInStage = false;
        return;
      }
      touchStartY = e.touches[0].clientY;
      swipedThisGesture = false;
      touchActiveInStage = window.scrollY <= m.end + 18;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActiveInStage || isModalOpen()) return;
      const m = getMetrics();
      if (!m || e.touches.length !== 1) return;
      const dy = touchStartY - e.touches[0].clientY;
      // Ignore tiny tap jitter so links/buttons remain effortlessly clickable
      if (Math.abs(dy) < 6) return;

      // Prevent native momentum flick so 1 thumb swipe = strictly 1 image
      e.preventDefault();

      if (swipedThisGesture || lockStepRef.current) return;
      if (Math.abs(dy) >= 28) {
        swipedThisGesture = true;
        step(dy > 0 ? 1 : -1);
      }
    };

    const onTouchEnd = () => {
      touchActiveInStage = false;
      swipedThisGesture = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen()) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') return;
      const m = getMetrics();
      if (!m || window.scrollY > m.end + 18) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        if (!lockStepRef.current) step(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        if (!lockStepRef.current) step(-1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      cancelScrollAnimation();
      lockStepRef.current = false;
    };
  }, [setActiveChapter]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const directScroll = reduce || isTouch;
    let raf = 0;
    let lastActive = 0;
    let initialized = false;
    let hiddenInDock = false;
    let cachedMaxScroll = 1;
    let lastPct = '';
    let lastRailVis = '';
    const start = performance.now();

    const syncStageSize = () => {
      const stage = stageRef.current;
      if (stage) {
        cachedMaxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
      }
    };
    syncStageSize();
    window.addEventListener('resize', syncStageSize, { passive: true });

    const update = (now: number) => {
      raf = 0;
      const t = (now - start) * 0.001;
      const stage = stageRef.current;

      if (stage) {
        const rect = stage.getBoundingClientRect();
        const raw = clamp(-rect.top / cachedMaxScroll, 0, 1);

        scrollTelemetry.targetFlightProgress = raw;
        scrollTelemetry.inDock = rect.bottom < window.innerHeight * 0.85;
        if (directScroll) scrollTelemetry.flightProgress = raw;

        const n = WORLD_BEATS.length;
        // Track targetScaled 1:1 — animateScrollToY owns the easing curve with zero secondary lag.
        const smoothScaled = raw * (n - 1);

        if (!initialized) {
          const initialActive = clamp(Math.round(smoothScaled), 0, n - 1);
          lastActive = initialActive;
          currentStepRef.current = initialActive;
          setActiveWorld(initialActive);
          setActiveChapter(initialActive);
          initialized = true;
        }

        const nextPct = `${String(Math.round(raw * 100)).padStart(2, '0')}%`;
        if (pctRef.current && nextPct !== lastPct) {
          lastPct = nextPct;
          pctRef.current.textContent = nextPct;
        }

        const vis = clamp((rect.bottom - window.innerHeight * 0.4) / 260, 0, 1);
        const visStr = vis.toFixed(3);
        if (railRef.current && visStr !== lastRailVis) {
          lastRailVis = visStr;
          railRef.current.style.opacity = visStr;
          railRef.current.style.pointerEvents = vis > 0.2 ? 'auto' : 'none';
        }

        // Sleep the rAF loop completely when scrolled deep past the flight stage;
        // wake instantaneously on the next scroll or resize event.
        const farBelow = rect.bottom < -window.innerHeight * 0.25;
        if (farBelow) {
          if (!hiddenInDock) {
            beatRefs.current.forEach((el) => {
              if (!el) return;
              el.style.opacity = '0';
              el.style.visibility = 'hidden';
              el.style.pointerEvents = 'none';
            });
            hiddenInDock = true;
          }
          return;
        }
        hiddenInDock = false;

        // Precision horizon crosshairs drift & rotate (+ -> × -> +) through seams
        if (crossRef.current && !reduce) {
          const shift = Math.sin(raw * Math.PI * 2) * 16 - scrollTelemetry.mouseX * 12;
          const opacity = 0.28 + Math.abs(Math.sin(smoothScaled * Math.PI)) * 0.26;
          crossRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
          crossRef.current.style.opacity = opacity.toFixed(3);

          const rot = smoothScaled * 45 + Math.sin(t * 0.6) * 4;
          tickRefs.current.forEach((span, idx) => {
            if (!span) return;
            const dir = idx % 2 === 0 ? 1 : -1;
            span.style.transform = `rotate(${(rot * dir).toFixed(1)}deg)`;
          });
        }

        // Switch active chapter strictly as the crossfade crosses midpoint (0.5),
        // keeping CipherText decode synced with the emerging plate and zero bounce.
        if (Math.abs(smoothScaled - lastActive) > 0.5) {
          const nearest = clamp(Math.round(smoothScaled), 0, n - 1);
          if (nearest !== lastActive) {
            lastActive = nearest;
            if (!lockStepRef.current) currentStepRef.current = nearest;
            setActiveWorld(nearest);
            setActiveChapter(nearest);
          }
        }

        const mx = scrollTelemetry.mouseX;
        const my = scrollTelemetry.mouseY;

        beatRefs.current.forEach((el, i) => {
          if (!el) return;
          const d = smoothScaled - i;
          const absD = Math.abs(d);

          // Keep a short crossfade between chapters so the copy never disappears at a seam.
          let op = 0;
          if (i === 0) op = smooth(1 - smoothScaled / 0.58);
          else if (i === n - 1) op = smooth(1 - Math.max(0, n - 1 - smoothScaled) / 0.58);
          else op = smooth(1 - absD / 0.58);

          const visible = op > 0.002;
          el.style.opacity = visible ? op.toFixed(3) : '0';
          el.style.visibility = visible ? 'visible' : 'hidden';
          el.style.pointerEvents = op > 0.45 ? 'auto' : 'none';

          if (!visible) return;

          const left = leftRefs.current[i];
          const right = rightRefs.current[i];

          if (reduce) {
            if (left) left.style.transform = 'none';
            if (right) right.style.transform = 'none';
            return;
          }

          if (isTouch) {
            const mobileArcY = Math.round(d * -22);
            const mobileSettle = 0.985 + op * 0.015;
            if (left) {
              left.style.transform = `translate3d(0, ${mobileArcY}px, 0) scale(${mobileSettle.toFixed(3)})`;
            }
            if (right) right.style.transform = 'none';
            return;
          }

          // Snap idle hero/chapter layers to crisp integer pixels (zero subpixel shimmer)
          const arcY = d * -34 + Math.sin(t * 0.72 + i * 1.4) * 2.5;
          const settleScale = 0.985 + op * 0.015;
          const lx = Math.round(mx * -6);
          const ly = Math.round(arcY + my * 4);

          if (left) {
            left.style.transform = `translate3d(${lx}px, ${ly}px, 0) scale(${settleScale.toFixed(3)})`;
          }

          if (right) {
            const rArcY = -d * 28 + Math.cos(t * 0.68 + i * 1.1) * 3;
            const rx = Math.round(mx * 8);
            const ry = Math.round(rArcY + my * -3.5);
            right.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${settleScale.toFixed(3)})`;
          }
        });
      }

      raf = requestAnimationFrame(update);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      window.removeEventListener('resize', syncStageSize);
    };
  }, [setActiveChapter]);

  return (
    <>
      {/* Right vertical orbital chapter ticks + live depth telemetry */}
      <div
        ref={railRef}
        aria-label="Page chapters"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-300 md:flex lg:right-8"
      >
        {WORLD_BEATS.map((beat, idx) => {
          const active = idx === activeWorld;
          return (
            <button
              key={beat.id}
              type="button"
              onClick={() => {
                currentStepRef.current = idx;
                scrollToWorld(idx);
              }}
              aria-label={`Jump to ${beat.label}`}
              className="group flex cursor-pointer items-center gap-2 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  active
                    ? 'translate-x-0 text-white opacity-100'
                    : 'translate-x-2 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {beat.index}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  active
                    ? 'h-[2px] w-6 bg-[#0097d9] shadow-[0_0_10px_rgba(0,151,217,0.85)]'
                    : 'h-[1px] w-3 bg-white/35 group-hover:w-5 group-hover:bg-white'
                }`}
              />
            </button>
          );
        })}
        <div className="mt-2 flex flex-col items-end gap-0.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/45">
            ORBIT {WORLD_BEATS[activeWorld]?.index ?? '01'}
          </span>
          <span
            ref={pctRef}
            className="font-mono text-[9px] tracking-[0.22em] text-[#5cc8f5]/85"
          >
            00%
          </span>
        </div>
      </div>

      {/* Continuous 6-Plate Orbital Flight Stage (snappier on mobile touch, cinematic on desktop) */}
      <section
        ref={stageRef}
        id="flight-stage"
        aria-label="InfiniteSol software engineering capabilities"
        className="relative z-10 h-[540svh] w-full md:h-[750svh]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {/* Rotating Precision Horizon Crosshairs (+ -> × -> +) */}
          <div
            ref={crossRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 mx-auto hidden w-full max-w-[1600px] -translate-y-1/2 items-center justify-between px-6 font-mono text-sm font-light text-white/45 sm:flex sm:px-10"
          >
            {[0, 1, 2, 3, 4].map((idx) => (
              <span
                key={idx}
                ref={(el) => {
                  tickRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                +
              </span>
            ))}
          </div>

          {/* Compact Encryption / Cipher-Decode Editorial Typography */}
          {WORLD_BEATS.map((beat, idx) => {
            const isHero = idx === 0;
            const isActive = activeWorld === idx && preloaderDone;
            const pair = COMPLEMENT_LINES[idx];
            const words = beat.title.split(' ');
            const lead = words.slice(0, -2).join(' ');
            const tail = words.slice(-2).join(' ');

            return (
              <article
                key={beat.id}
                ref={(el) => {
                  beatRefs.current[idx] = el;
                }}
                style={{
                  opacity: isHero ? 1 : 0,
                  visibility: isHero ? 'visible' : 'hidden',
                  pointerEvents: isHero ? 'auto' : 'none',
                  zIndex: 10 + idx,
                }}
                className="absolute inset-x-0 bottom-0 flex w-full items-end px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-10 sm:pb-11"
              >
                <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-6 md:flex-row md:items-end">
                  {/* Bottom-Left Compact Encrypted Headline Plane */}
                  <div
                    ref={(el) => {
                      leftRefs.current[idx] = el;
                    }}
                    className="max-w-2xl will-change-transform"
                  >
                    <div className="mb-3 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.2em] text-slate-300/90 sm:text-[11px] sm:tracking-[0.22em]">
                      <span className="shrink-0 whitespace-nowrap">{beat.index} / 06</span>
                      <span className="h-[1px] w-5 shrink-0 bg-white/35" />
                      {beat.mobileEyebrow ? (
                        <>
                          <span className="whitespace-nowrap sm:hidden" aria-hidden="true">
                            <CipherText
                              text={beat.mobileEyebrow.toUpperCase()}
                              active={isActive}
                              delayMs={isHero ? 260 : 0}
                              durationMs={680}
                              className="text-[#5cc8f5]"
                            />
                          </span>
                          <span className="hidden sm:inline">
                            <CipherText
                              text={beat.eyebrow.toUpperCase()}
                              active={isActive}
                              delayMs={isHero ? 260 : 0}
                              durationMs={680}
                              className="text-[#5cc8f5]"
                            />
                          </span>
                        </>
                      ) : (
                        <CipherText
                          text={beat.eyebrow.toUpperCase()}
                          active={isActive}
                          delayMs={isHero ? 260 : 0}
                          durationMs={680}
                          className="text-[#5cc8f5]"
                        />
                      )}
                    </div>

                    {isHero ? (
                      <h1 className="font-display text-[clamp(2.2rem,9.2vw,3.1rem)] font-medium uppercase leading-[1.05] tracking-[-0.025em] text-white [text-shadow:0_4px_22px_rgba(0,0,0,0.9)] sm:text-[clamp(2.25rem,3.8vw,3.45rem)] sm:leading-[1.06]">
                        <CipherText
                          text="INFINITESOL"
                          active={isActive}
                          delayMs={260}
                          durationMs={680}
                          className="block whitespace-nowrap"
                        />
                        <CipherText
                          text="SOFTWARE ENGINEERING"
                          active={isActive}
                          delayMs={260}
                          durationMs={680}
                          className="block text-white/92"
                        />
                        <CipherText
                          text="BEYOND THE POSSIBLE"
                          active={isActive}
                          delayMs={260}
                          durationMs={680}
                          className="block text-[#bfe8fa]"
                        />
                      </h1>
                    ) : (
                      <h2 className="font-display text-[clamp(2.05rem,8.4vw,2.75rem)] font-medium uppercase leading-[1.05] tracking-[-0.025em] text-white [text-shadow:0_4px_22px_rgba(0,0,0,0.9)] sm:text-[clamp(2rem,3.4vw,3rem)] sm:leading-[1.06]">
                        <CipherText
                          text={lead.toUpperCase()}
                          active={isActive}
                          delayMs={0}
                          durationMs={640}
                          className="block"
                        />
                        <CipherText
                          text={tail.toUpperCase()}
                          active={isActive}
                          delayMs={0}
                          durationMs={640}
                          className="block text-[#bfe8fa]"
                        />
                      </h2>
                    )}

                    <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-slate-200/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)] sm:mt-3.5 sm:text-[15.5px] sm:leading-relaxed">
                      {beat.body}
                    </p>

                    {beat.quickActions && (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {beat.quickActions.map((act) => (
                          <Link
                            key={act.label}
                            href={act.href}
                            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/22 bg-[#0d1016]/82 px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-white transition hover:border-[#0097d9] hover:bg-[#0097d9]/25 sm:text-[11px]"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#5cc8f5]" />
                          </Link>
                        ))}
                      </div>
                    )}

                    {idx === WORLD_BEATS.length - 1 && (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setBriefOpen(true)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-3 font-mono text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5] sm:text-[11px]"
                        >
                          Start a project
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollToSection('ai-engineering')}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0a0c10]/82 px-5 py-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-white transition hover:border-white sm:text-[11px]"
                        >
                          Ecosystem &amp; Stack ↓
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bottom-Right Compact Decrypted Mirror Tagline */}
                  <div
                    ref={(el) => {
                      rightRefs.current[idx] = el;
                    }}
                    className="hidden text-right will-change-transform md:block"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (idx < WORLD_BEATS.length - 1) {
                          const next = idx + 1;
                          currentStepRef.current = next;
                          scrollToWorld(next);
                        } else {
                          setBriefOpen(true);
                        }
                      }}
                      className="group cursor-pointer text-right focus-visible:outline-none"
                    >
                      <span className="block font-display text-[clamp(1.35rem,2.05vw,1.9rem)] font-medium uppercase leading-[1.08] tracking-[-0.015em] not-italic text-white/92 [text-shadow:0_4px_18px_rgba(0,0,0,0.88)] transition group-hover:text-[#5cc8f5]">
                        <CipherText
                          text={pair.top}
                          active={isActive}
                          delayMs={isHero ? 260 : 0}
                          durationMs={680}
                          className="block"
                        />
                        <CipherText
                          text={pair.bottom}
                          active={isActive}
                          delayMs={isHero ? 260 : 0}
                          durationMs={680}
                          className="block"
                        />
                      </span>
                      <span className="mt-2 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400 transition group-hover:text-white">
                        {idx < WORLD_BEATS.length - 1 ? 'Next Chapter ↓' : 'Let’s Talk →'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
