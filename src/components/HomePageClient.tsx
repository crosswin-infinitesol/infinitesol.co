'use client';

import { SmoothScrollProvider } from './SmoothScrollProvider';
import { OrbitScrollWorldHost } from './OrbitScrollWorldHost';
import { PreloaderIntro } from './PreloaderIntro';
import { MagneticCursor } from './MagneticCursor';
import { Navbar } from './Navbar';
import { LusionStageHUD } from './LusionStageHUD';
import { IntegrationsDeliverySection } from './sections/IntegrationsDeliverySection';
import { StackCTASection } from './sections/StackCTASection';
import { Footer } from './Footer';
import { BriefModal } from './BriefModal';
import { SolarHorizonTransition } from './SolarHorizonTransition';
import { CornerSpaceAtmosphere } from './CornerSpaceAtmosphere';

export function HomePageClient() {
  return (
    <SmoothScrollProvider>
      <PreloaderIntro />
      <OrbitScrollWorldHost />
      <MagneticCursor />
      <Navbar />

      <main className="relative z-10">
        {/* Continuous 6-plate Lusion-inspired cosmic orbital flight + 3D dust/debris */}
        <LusionStageHUD />

        {/* Full-viewport seamless dark -> white daylight morph veil */}
        <SolarHorizonTransition zIndex={15} />

        {/* Unified sunlit white orbital-activity dock (overflow-x-clip keeps sticky card runway working) */}
        <div
          id="light-dock"
          className="relative z-20 overflow-x-clip bg-transparent text-[#0a0c10]"
        >
          <CornerSpaceAtmosphere />
          {/* Global subtle telemetry grid running cleanly through white sections (mask scoped strictly to top 168px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[168px] opacity-[0.38]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)',
              backgroundSize: '84px 84px',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,1) 140px)',
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,1) 140px)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[168px] opacity-[0.38]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)',
              backgroundSize: '84px 84px',
            }}
          />

          <IntegrationsDeliverySection />
          <StackCTASection />

          {/* Bottom Earth-limb eclipse curve back into dark lunar Footer */}
          <div aria-hidden="true" className="pointer-events-none relative z-10 -mb-px h-16 w-full overflow-hidden sm:h-24">
            <svg
              viewBox="0 0 1440 84"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="earth-limb-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0097d9" stopOpacity="0" />
                  <stop offset="28%" stopColor="#5cc8f5" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#5cc8f5" stopOpacity="0.92" />
                  <stop offset="72%" stopColor="#0097d9" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0097d9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,4 Q720,82 1440,4 L1440,84 L0,84 Z" fill="#050608" />
              <path
                d="M0,4 Q720,82 1440,4"
                fill="none"
                stroke="#0097d9"
                strokeOpacity="0.18"
                strokeWidth="5"
              />
              <path
                d="M0,4 Q720,82 1440,4"
                fill="none"
                stroke="url(#earth-limb-rim)"
                strokeWidth="1.5"
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute bottom-[48.8%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#5cc8f5] shadow-[0_0_10px_rgba(92,200,245,0.9)]"
            />
          </div>
        </div>
      </main>

      <Footer />
      <BriefModal />
    </SmoothScrollProvider>
  );
}
