'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AI_STAGES } from '@/data/homepage';

gsap.registerPlugin(ScrollTrigger);

export function AIPlanningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 62%',
              end: 'bottom 68%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.ai-stage-card', {
        x: -36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-planning"
      className="relative flex min-h-screen items-center overflow-hidden py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-start gap-14 px-6 sm:px-8 lg:grid-cols-12">
        {/* Left: Narrative + animated 6-stage vertical spine */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-coral">
            <span className="h-[1px] w-8 bg-coral" />
            05 / AI Project Planning
          </span>

          <h2 className="mt-5 font-display text-[clamp(2.3rem,5vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
            Give automation <span className="text-prism">a useful job</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Start with a specific task and a way to judge the result. The data, system boundaries and human review process shape what is sensible to build.
          </p>

          <div className="relative mt-12 space-y-5 pl-10 sm:pl-12">
            {/* Static rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-3.5 top-4 w-[2px] bg-white/10"
            />
            {/* Scroll-scrubbed glowing spine */}
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute bottom-4 left-3.5 top-4 w-[2px] origin-top bg-gradient-to-b from-[#6e56ff] via-[#22f0d8] to-[#ff7a45] shadow-[0_0_16px_rgba(34,240,216,0.7)]"
            />

            {AI_STAGES.map((stage, idx) => {
              const dotColor =
                idx % 3 === 0 ? '#6e56ff' : idx % 3 === 1 ? '#22f0d8' : '#ff7a45';
              return (
                <div
                  key={stage.step}
                  className="ai-stage-card glass-panel group relative rounded-2xl p-5 transition-all duration-300 hover:translate-x-1.5 hover:border-white/25 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-[#06060c] sm:-left-[41px]"
                    style={{
                      backgroundColor: dotColor,
                      boxShadow: `0 0 18px ${dotColor}`,
                    }}
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.22em]"
                        style={{ color: dotColor }}
                      >
                        Stage {stage.step}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky summary frame letting 3D Neural Pipeline illuminate alongside */}
        <div className="lg:sticky lg:top-32 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-glacier">
              AI &amp; Application Engineering
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
              Build the application around the intelligence
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A model is one part of a working product. Users still need a clear interface, dependable data access and a way to review the output.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink/85">
              {[
                'Conversational interfaces and handover',
                'Document and information workflows',
                'Application and API integration',
                'Evaluation and human review',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-glacier" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
