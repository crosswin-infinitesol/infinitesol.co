'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { WORLD_BEATS } from '@/data/worlds';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import { scrollToWorld } from './SmoothScrollProvider';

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
  const eyeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodyRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const crossRef = useRef<HTMLDivElement>(null);
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [activeWorld, setActiveWorld] = useState(0);

  const openDrawer = useSceneStore((s) => s.openDrawer);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const setActiveChapter = useSceneStore((s) => s.setActiveChapter);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastActive = 0;
    let smoothScaled = 0;
    const start = performance.now();

    const update = (now: number) => {
      const t = (now - start) * 0.001;
      const stage = stageRef.current;

      if (stage) {
        const rect = stage.getBoundingClientRect();
        const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
        const raw = clamp(-rect.top / maxScroll, 0, 1);

        scrollTelemetry.targetFlightProgress = raw;
        scrollTelemetry.inDock = rect.bottom < window.innerHeight * 0.85;
        if (reduce) scrollTelemetry.flightProgress = raw;

        const n = WORLD_BEATS.length;
        const targetScaled = raw * (n - 1);
        smoothScaled += (targetScaled - smoothScaled) * (reduce ? 1 : 0.14);

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${raw})`;
        }

        if (pctRef.current) {
          pctRef.current.textContent = `${String(Math.round(raw * 100)).padStart(3, '0')}%`;
        }

        // Precision horizon crosshairs drift & rotate (+ -> × -> +) through orbital seams
        if (crossRef.current && !reduce) {
          const shift = Math.sin(raw * Math.PI * 2) * 18 - scrollTelemetry.mouseX * 14;
          const opacity = 0.28 + Math.abs(Math.sin(smoothScaled * Math.PI)) * 0.28;
          crossRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
          crossRef.current.style.opacity = opacity.toFixed(3);

          const rot = smoothScaled * 45 + Math.sin(t * 0.6) * 4;
          tickRefs.current.forEach((span, idx) => {
            if (!span) return;
            const dir = idx % 2 === 0 ? 1 : -1;
            span.style.transform = `rotate(${(rot * dir).toFixed(1)}deg)`;
          });
        }

        if (railRef.current) {
          const vis = clamp((rect.bottom - window.innerHeight * 0.4) / 260, 0, 1);
          railRef.current.style.opacity = String(vis);
          railRef.current.style.pointerEvents = vis > 0.2 ? 'auto' : 'none';
        }

        const nearest = clamp(Math.round(targetScaled), 0, n - 1);
        if (nearest !== lastActive) {
          lastActive = nearest;
          setActiveWorld(nearest);
          setActiveChapter(nearest);
        }

        const mx = scrollTelemetry.mouseX;
        const my = scrollTelemetry.mouseY;

        beatRefs.current.forEach((el, i) => {
          if (!el) return;
          // Signed distance: <0 approaching from deep space, 0 locked, >0 rushing past lens
          const d = smoothScaled - i;
          const absD = Math.abs(d);

          let op = 0;
          if (i === 0) op = smooth(1 - smoothScaled / 0.56);
          else if (i === n - 1) op = smooth(1 - Math.max(0, n - 1 - smoothScaled) / 0.52);
          else op = smooth(1 - absD / 0.54);

          el.style.opacity = String(op);
          el.style.pointerEvents = op > 0.45 ? 'auto' : 'none';

          if (reduce) {
            el.style.transform = 'none';
            el.style.filter = 'none';
            return;
          }

          // Skip heavy style writes on fully faded scenes
          if (op <= 0.004) return;

          // Zero-gravity curved orbital drift + lens-focus pull
          const left = leftRefs.current[i];
          const right = rightRefs.current[i];
          const eye = eyeRefs.current[i];
          const heading = headingRefs.current[i];
          const body = bodyRefs.current[i];

          // Whole beat gently flies along curved Z-space axis
          const z = d < 0 ? d * 240 : d * 170; // far behind -> past camera
          const arcY = d * -44 + Math.sin(t * 0.72 + i * 1.4) * 5.5;
          const arcX = Math.sin(d * 1.2) * -22 + Math.cos(t * 0.55 + i) * 3.5;
          const rotX = clamp(-d * 14, -12, 12);
          const rotY = clamp(d * 6 + mx * 2.5, -8, 8);
          const scale = clamp(1 + d * 0.1, 0.88, 1.12);
          const blur = absD > 0.14 ? Math.min(8.5, (absD - 0.14) * 17) : 0;

          if (left) {
            left.style.transform = `translate3d(${(arcX + mx * -8).toFixed(1)}px, ${(arcY + my * 6).toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            left.style.filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : 'none';
          }

          // Opposing subtle depth parallax for eyebrow, headline & body
          if (eye) {
            const eyeTrack = Math.min(0.42, 0.24 + absD * 0.28);
            eye.style.letterSpacing = `${eyeTrack.toFixed(3)}em`;
            eye.style.transform = `translate3d(${(mx * -14).toFixed(1)}px, ${(my * 8 + d * -14).toFixed(1)}px, 24px)`;
          }

          if (heading) {
            // Letters subtly pull together as text locks into orbital focus
            const track = -0.03 + absD * 0.085;
            heading.style.letterSpacing = `${track.toFixed(4)}em`;
            heading.style.transform = `translate3d(${(mx * -6).toFixed(1)}px, ${(my * 4).toFixed(1)}px, 0px)`;
          }

          if (body) {
            body.style.transform = `translate3d(${(mx * -3).toFixed(1)}px, ${(my * 2 + d * 12).toFixed(1)}px, -16px)`;
          }

          // Counter-floating right italic mirror tagline
          if (right) {
            const rz = d < 0 ? d * 190 : d * 130;
            const rArcY = -d * 34 + Math.cos(t * 0.68 + i * 1.1) * 6;
            const rArcX = Math.sin(d * 1.1) * 26 + mx * 12;
            const rRotY = clamp(-d * 8 + mx * 3.2, -10, 10);
            right.style.transform = `translate3d(${rArcX.toFixed(1)}px, ${(rArcY + my * -5).toFixed(1)}px, ${rz.toFixed(1)}px) rotateX(${(rotX * 0.8).toFixed(2)}deg) rotateY(${rRotY.toFixed(2)}deg)`;
            right.style.filter = blur > 0.25 ? `blur(${(blur * 0.85).toFixed(1)}px)` : 'none';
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
      {/* Razor-thin monochrome-cyan scroll progress bar */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/10">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-white via-[#5cc8f5] to-[#0097d9]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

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
              onClick={() => scrollToWorld(idx)}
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
        <span
          ref={pctRef}
          className="mt-2 font-mono text-[9px] tracking-[0.22em] text-[#5cc8f5]/85"
        >
          000%
        </span>
      </div>

      {/* Continuous 6-Plate Orbital Flight Stage */}
      <section
        ref={stageRef}
        id="flight-stage"
        aria-label="InfiniteSol software engineering capabilities"
        className="relative z-10 w-full"
        style={{ height: `${WORLD_BEATS.length * 125}vh` }}
      >
        <div
          className="sticky top-0 h-[100dvh] w-full overflow-hidden"
          style={{ perspective: '1100px', perspectiveOrigin: '50% 50%' }}
        >
          {/* Rotating Precision Horizon Crosshairs (+ -> × -> +) */}
          <div
            ref={crossRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-1/2 z-20 mx-auto hidden w-full max-w-[1600px] -translate-y-1/2 items-center justify-between px-6 font-mono text-sm font-light text-white/45 sm:flex sm:px-10"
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

          {/* Zero-Gravity 3D Floating Editorial Typography */}
          {WORLD_BEATS.map((beat, idx) => {
            const isHero = idx === 0;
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
                  pointerEvents: isHero ? 'auto' : 'none',
                  transformStyle: 'preserve-3d',
                }}
                className="absolute inset-x-0 bottom-0 flex w-full items-end px-5 pb-[calc(2.2rem+env(safe-area-inset-bottom))] sm:px-10 sm:pb-12"
              >
                <div
                  className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-6 md:flex-row md:items-end"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Bottom-Left Zero-G Headline Plane */}
                  <div
                    ref={(el) => {
                      leftRefs.current[idx] = el;
                    }}
                    className="max-w-2xl will-change-[transform,filter]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      ref={(el) => {
                        eyeRefs.current[idx] = el;
                      }}
                      className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-300/90 will-change-transform"
                    >
                      <span>{beat.index} / 06</span>
                      <span className="h-[1px] w-6 bg-white/35" />
                      <span className="text-[#5cc8f5]">{beat.eyebrow}</span>
                    </div>

                    <div
                      ref={(el) => {
                        headingRefs.current[idx] = el;
                      }}
                      className="will-change-[transform,letter-spacing]"
                    >
                      {isHero ? (
                        <h1 className="font-display text-[clamp(2.2rem,5.1vw,4.45rem)] font-medium uppercase leading-[0.98] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
                          {[
                            { text: 'WE ARE', italic: false, soft: false },
                            { text: 'INFINITESOL', italic: false, soft: false },
                            { text: 'SOFTWARE ENGINEERING', italic: false, soft: true },
                            { text: 'BEYOND THE POSSIBLE', italic: true, soft: false },
                          ].map((line, lIdx) => (
                            <motion.span
                              key={line.text}
                              initial={{ opacity: 0, y: 26, filter: 'blur(10px)', letterSpacing: '0.08em' }}
                              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', letterSpacing: '-0.03em' }}
                              transition={{
                                duration: 0.95,
                                delay: 0.2 + lIdx * 0.12,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className={`block ${
                                line.italic
                                  ? '[font-style:italic] text-[#eef7fc]'
                                  : line.soft
                                    ? 'font-normal text-white/95'
                                    : ''
                              }`}
                            >
                              {line.text}
                            </motion.span>
                          ))}
                        </h1>
                      ) : (
                        <h2 className="font-display text-[clamp(2rem,4.5vw,3.9rem)] font-medium uppercase leading-[0.99] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.88)]">
                          <span>{lead} </span>
                          <em className="[font-style:italic] text-[#eef6fc]">{tail}</em>
                        </h2>
                      )}
                    </div>

                    <p
                      ref={(el) => {
                        bodyRefs.current[idx] = el;
                      }}
                      className="mt-3.5 max-w-[46ch] text-xs leading-relaxed text-slate-300/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] will-change-transform sm:text-sm"
                    >
                      {beat.body}
                    </p>

                    {beat.quickActions && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {beat.quickActions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => openDrawer(act.drawer)}
                            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#0d1016]/65 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:border-[#0097d9] hover:bg-[#0097d9]/20"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3 text-[#5cc8f5]" />
                          </button>
                        ))}
                      </div>
                    )}

                    {idx === WORLD_BEATS.length - 1 && (
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setBriefOpen(true)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                        >
                          Start a project
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            document
                              .getElementById('integrations')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0a0c10]/55 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white"
                        >
                          Ecosystem &amp; Stack ↓
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bottom-Right Counter-Floating Zero-G Mirror Tagline */}
                  <div
                    ref={(el) => {
                      rightRefs.current[idx] = el;
                    }}
                    className="hidden text-right will-change-[transform,filter] md:block"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        idx < WORLD_BEATS.length - 1
                          ? scrollToWorld(idx + 1)
                          : setBriefOpen(true)
                      }
                      className="group cursor-pointer text-right focus-visible:outline-none"
                    >
                      <span className="block font-display text-[clamp(1.6rem,2.7vw,2.6rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em] text-white/95 [font-style:italic] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] transition group-hover:text-[#5cc8f5]">
                        {pair.top}
                        <br />
                        {pair.bottom}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 transition group-hover:text-white">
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
