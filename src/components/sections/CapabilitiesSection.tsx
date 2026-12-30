'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Brain,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CAPABILITIES, type CapabilityItem } from '@/data/homepage';
import { TiltGlassCard } from '@/components/TiltGlassCard';
import { useSceneStore } from '@/store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

function CapabilityIcon({
  icon,
  color,
}: {
  icon: CapabilityItem['icon'];
  color: string;
}) {
  const props = { className: 'h-5 w-5', style: { color } };
  switch (icon) {
    case 'layers':
      return <Layers {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'trending':
      return <TrendingUp {...props} />;
    case 'brain':
      return <Brain {...props} />;
  }
}

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const setHoveredCapability = useSceneStore((s) => s.setHoveredCapability);
  const openDrawer = useSceneStore((s) => s.openDrawer);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cap-card', {
        y: 52,
        opacity: 0,
        scale: 0.96,
        duration: 0.8,
        stagger: { amount: 0.45, from: 'start' },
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
      id="capabilities"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-violet-soft">
              <span className="h-[1px] w-8 bg-violet-soft" />
              03 / Capabilities
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
              From business requirement to{' '}
              <span className="text-prism">working product</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Hover any discipline to highlight its module in 3D space, or click to inspect scope and delivery focus.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <TiltGlassCard
              key={cap.id}
              accent={cap.accent}
              cursorHint="INSPECT"
              onClick={() => openDrawer(cap.drawer)}
              onHoverChange={(hovering) => setHoveredCapability(hovering ? idx : null)}
              className="cap-card flex h-full flex-col p-7"
            >
              <div className="flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    borderColor: `${cap.accent}50`,
                    backgroundColor: `${cap.accent}18`,
                  }}
                >
                  <CapabilityIcon icon={cap.icon} color={cap.accent} />
                </div>
                <span className="font-mono text-xs tracking-[0.18em] text-muted">
                  {cap.index}
                </span>
              </div>

              <span
                className="mt-7 block font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: cap.accent }}
              >
                {cap.shortTag}
              </span>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                {cap.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {cap.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-semibold text-ink/85 transition-colors group-hover:text-glacier">
                <span>Explore details</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
