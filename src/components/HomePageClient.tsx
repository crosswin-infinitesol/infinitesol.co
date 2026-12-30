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

        {/* Cohesive dark basalt ecosystem dock below the orbital flight */}
        <div className="relative z-20 border-t border-white/[0.08] bg-gradient-to-b from-[#0a0c10]/94 via-[#0a0c10]/98 to-[#0a0c10] backdrop-blur-2xl">
          <IntegrationsDeliverySection />
          <StackCTASection />
        </div>
      </main>

      <Footer />
      <DetailDrawer />
      <BriefModal />
    </SmoothScrollProvider>
  );
}
