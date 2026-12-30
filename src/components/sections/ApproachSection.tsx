'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APPROACH_CONTENT } from '@/data/homepage';
import { TiltGlassCard } from '@/components/TiltGlassCard';

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 8 },
          {
            xPercent: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      gsap.from('.approach-reveal', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative flex min-h-screen items-center overflow-hidden py-28 sm:py-36"
    >
      {/* Giant parallax watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(8rem,22vw,20rem)] font-bold leading-none tracking-[-0.06em] text-white/[0.028]"
      >
        ENGINEER · BUILD · CONNECT ·
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12">
        {/* Left window stays open so the 3D InfiniteSol Knot shines prominently here */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="glass-panel approach-reveal inline-flex flex-col gap-3 rounded-3xl p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-glacier">
              02 / Purpose-Built Systems
            </span>
            <p className="font-display text-lg font-semibold leading-snug text-ink">
              &ldquo;Start with who is involved, what they need to do, and where the current tool gets in the way.&rdquo;
            </p>
            <div className="flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              Dubai · Coimbatore
            </div>
          </div>
        </div>

        {/* Right narrative + outcome tiles */}
        <div className="lg:col-span-7">
          <span className="approach-reveal inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-glacier">
            <span className="h-[1px] w-8 bg-glacier" />
            {APPROACH_CONTENT.eyebrow}
          </span>

          <h2 className="approach-reveal mt-5 font-display text-[clamp(2.3rem,5vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
            {APPROACH_CONTENT.heading}
          </h2>

          <div className="approach-reveal mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {APPROACH_CONTENT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {APPROACH_CONTENT.outcomes.map((item, idx) => (
              <TiltGlassCard
                key={item.index}
                accent={idx % 2 === 0 ? '#6e56ff' : '#22f0d8'}
                className="approach-reveal p-6"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-violet-soft">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
