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
import { DetailDrawer } from './DetailDrawer';
import { BriefModal } from './BriefModal';
import { SolarHorizonTransition } from './SolarHorizonTransition';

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

        {/* Unified sunlit white orbital-activity dock (transparent over seamless fixed veil) */}
        <div
          id="light-dock"
          className="relative z-20 overflow-hidden bg-transparent text-[#0a0c10]"
        >
          {/* Global subtle telemetry grid running cleanly through white sections */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.38]"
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

          <IntegrationsDeliverySection />
          <StackCTASection />

          {/* Bottom crisp curved eclipse transition back into dark lunar Footer */}
          <div aria-hidden="true" className="pointer-events-none relative z-10 -mb-px h-16 w-full overflow-hidden sm:h-20">
            <svg
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path d="M0,0 Q720,72 1440,0 L1440,72 L0,72 Z" fill="#050608" />
              <path
                d="M0,0 Q720,72 1440,0"
                fill="none"
                stroke="rgba(0,151,217,0.42)"
                strokeWidth="1.25"
              />
            </svg>
          </div>
        </div>
      </main>

      <Footer />
      <DetailDrawer />
      <BriefModal />
    </SmoothScrollProvider>
  );
}
