import type { Metadata } from 'next';
import Link from 'next/link';
import type { Graph } from 'schema-dts';
import { Mail } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BriefModal } from '@/components/BriefModal';
import { MagneticCursor } from '@/components/MagneticCursor';
import { CipherText } from '@/components/CipherText';
import { SolarHorizonTransition } from '@/components/SolarHorizonTransition';
import { CornerSpaceAtmosphere } from '@/components/CornerSpaceAtmosphere';
import { IndustriesScrollGallery } from '@/components/IndustriesScrollGallery';
import { getAllIndustries } from '@/lib/pages';
import { assetPath, CONTACT_EMAIL, IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

const INDUSTRIES_URL = `${SITE_URL}/industries`;
const INDUSTRIES_LIST = getAllIndustries();

export const metadata: Metadata = {
  title: 'Industries We Serve | InfiniteSol Software House',
  description:
    'Custom software, web platforms, ERP systems, and AI automation tailored for FinTech, HealthTech, EdTech, E-Commerce, Logistics, and Telecom.',
  alternates: { canonical: INDUSTRIES_URL },
  openGraph: {
    type: 'website',
    url: INDUSTRIES_URL,
    siteName: 'InfiniteSol',
    title: 'Industries We Serve | InfiniteSol Software House',
    description:
      'Explore software engineering solutions across six global sectors: FinTech, HealthTech, EdTech, E-Commerce, Logistics, and Telecom.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Serve | InfiniteSol Software House',
    description:
      'Custom software and AI automation tailored for FinTech, HealthTech, EdTech, E-Commerce, Logistics, and Telecom.',
  },
};

const AMBIENT_NODES = [
  { left: '8%', top: '16%', size: 4, delay: '0s', cyan: true },
  { left: '88%', top: '24%', size: 3, delay: '1.1s', cyan: false },
  { left: '14%', top: '58%', size: 4, delay: '0.6s', cyan: true },
  { left: '91%', top: '72%', size: 3, delay: '1.8s', cyan: false },
];

const industriesSchema: Graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${INDUSTRIES_URL}#webpage`,
      url: INDUSTRIES_URL,
      name: 'Industries We Serve | InfiniteSol Software House',
      description:
        'Custom software, web platforms, ERP systems, and AI automation shaped around real industry constraints and workflows.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['main h1', 'main section:first-of-type p'],
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: INDUSTRIES_LIST.length,
        itemListElement: INDUSTRIES_LIST.map((ind, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: ind.label,
          url: `${SITE_URL}${ind.href}`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: INDUSTRIES_URL },
      ],
    },
  ] as unknown as Graph['@graph'],
};

export default function IndustriesPage() {
  return (
    <>
      {IS_SEO_ENABLED && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesSchema) }}
        />
      )}

      <Navbar />
      <MagneticCursor />
      <BriefModal />

      <main className="relative min-h-screen bg-[#0a0c10] text-ink">
        {/* Dark atmospheric orbital hero — fills first screen cleanly on mobile & desktop */}
        <section className="relative z-0 flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath('/images/page-industries.webp')}
              alt=""
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center opacity-58"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,12,16,0.34) 0%, rgba(10,12,16,0.52) 52%, #0a0c10 100%)',
              }}
            />
            <div
              className="hero-horizon-breath pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(62% 56% at 88% 12%, rgba(191,232,250,0.85) 0%, rgba(0,151,217,0.55) 34%, rgba(10,12,16,0) 72%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300">
                <span className="h-[1px] w-6 bg-[#0097d9]" />
                <CipherText
                  text="INDUSTRIES"
                  active
                  durationMs={520}
                  className="text-[#5cc8f5]"
                />
              </div>

              <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-white">
                <CipherText
                  text="SIX GLOBAL SECTORS."
                  active
                  delayMs={60}
                  durationMs={620}
                  className="block"
                />
                <span className="block not-italic text-[#bfe8fa]">
                  <CipherText
                    text="ONE STUDIO."
                    active
                    delayMs={200}
                    durationMs={700}
                  />
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                Software shaped around the operational constraints, compliance steps, and user workflows specific to your sector.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Industries enquiry')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Discuss a project
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white/45"
                >
                  Explore Services →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Full-viewport seamless Dark -> White Daylight Morph veil */}
        <SolarHorizonTransition zIndex={5} />

        {/* Unified sunlit white orbital-space dock (overflow-x-clip keeps GSAP pinning intact) */}
        <div
          id="light-dock"
          className="relative z-10 overflow-x-clip bg-transparent text-[#0a0c10]"
        >
          <CornerSpaceAtmosphere />
          {/* Fine architectural telemetry grid */}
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

          {/* Subtle orbital continuity layer */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <svg
              viewBox="0 0 1200 900"
              className="absolute left-1/2 top-1/2 h-[92%] w-[108%] min-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-75"
              fill="none"
            >
              <g className="orbit-ring-slow">
                <circle
                  cx="600"
                  cy="450"
                  r="410"
                  stroke="rgba(15,23,42,0.075)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle cx="1010" cy="450" r="8" fill="rgba(0,151,217,0.22)" className="sat-ping" />
                <circle cx="1010" cy="450" r="4" fill="#0097d9" />
              </g>
              <g className="orbit-ring-mid">
                <circle
                  cx="600"
                  cy="450"
                  r="290"
                  stroke="rgba(0,151,217,0.14)"
                  strokeWidth="1"
                />
                <circle cx="600" cy="160" r="3.5" fill="#0a0c10" />
              </g>
            </svg>
            {AMBIENT_NODES.map((node, idx) => (
              <span
                key={idx}
                className={`orbit-drift absolute rounded-full ${
                  node.cyan ? 'bg-[#0097d9]/50' : 'bg-slate-400/50'
                }`}
                style={{
                  left: node.left,
                  top: node.top,
                  width: node.size,
                  height: node.size,
                  animationDelay: node.delay,
                }}
              />
            ))}
          </div>

          {/* Pinned horizontal scroll-driven industry showcase */}
          <IndustriesScrollGallery />

          {/* Bottom crisp curved transition back into dark Footer */}
          <div aria-hidden="true" className="pointer-events-none relative z-10 -mb-px h-16 w-full overflow-hidden sm:h-20">
            <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="h-full w-full">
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
    </>
  );
}
