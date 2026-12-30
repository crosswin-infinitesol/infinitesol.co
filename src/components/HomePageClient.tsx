'use client';

import { SmoothScrollProvider } from './SmoothScrollProvider';
import { ScrollSceneHost } from './three/ScrollSceneHost';
import { PreloaderIntro } from './PreloaderIntro';
import { MagneticCursor } from './MagneticCursor';
import { ChapterHUD } from './ChapterHUD';
import { Navbar } from './Navbar';
import { HeroSection } from './sections/HeroSection';
import { ApproachSection } from './sections/ApproachSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { IndustriesSection } from './sections/IndustriesSection';
import { AIPlanningSection } from './sections/AIPlanningSection';
import { IntegrationsDeliverySection } from './sections/IntegrationsDeliverySection';
import { StackCTASection } from './sections/StackCTASection';
import { Footer } from './Footer';
import { DetailDrawer } from './DetailDrawer';
import { BriefModal } from './BriefModal';

export function HomePageClient() {
  return (
    <SmoothScrollProvider>
      <PreloaderIntro />
      <ScrollSceneHost />
      <MagneticCursor />
      <ChapterHUD />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <ApproachSection />
        <CapabilitiesSection />
        <IndustriesSection />
        <AIPlanningSection />
        <IntegrationsDeliverySection />
        <StackCTASection />
      </main>

      <Footer />
      <DetailDrawer />
      <BriefModal />
    </SmoothScrollProvider>
  );
}
