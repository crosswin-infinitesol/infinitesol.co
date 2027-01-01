import Link from 'next/link';
import type { Graph } from 'schema-dts';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BriefModal } from '@/components/BriefModal';
import { MagneticCursor } from '@/components/MagneticCursor';
import { CipherText } from '@/components/CipherText';
import { SolarHorizonTransition } from '@/components/SolarHorizonTransition';
import { CornerSpaceAtmosphere } from '@/components/CornerSpaceAtmosphere';
import { EditorialSectionHeading, RevealItem } from '@/components/EditorialReveal';
import { assetPath, CONTACT_EMAIL, IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

export interface HubCardItem {
  title: string;
  description: string;
  href: string;
  tag: string;
  image?: string;
}

export interface HubGroup {
  heading: string;
  eyebrow?: string;
  items: HubCardItem[];
}

interface HubPageTemplateProps {
  title: string;
  description: string;
  canonicalPath: string;
  heroImage: string;
  eyebrow: string;
  headlineLead: string;
  headlineTail: string;
  intro: string;
  groups: HubGroup[];
  ctaLink?: { label: string; href: string };
}

export function HubPageTemplate({
  title,
  description,
  canonicalPath,
  heroImage,
  eyebrow,
  headlineLead,
  headlineTail,
  intro,
  groups,
  ctaLink,
}: HubPageTemplateProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const allItems = groups.flatMap((g) => g.items);
  const schema: Graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['main h1', 'main section:first-of-type p'],
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: allItems.length,
          itemListElement: allItems.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
            url: `${SITE_URL}${item.href}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: eyebrow, item: canonicalUrl },
        ],
      },
    ] as unknown as Graph['@graph'],
  };

  return (
    <>
      {IS_SEO_ENABLED && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
              src={assetPath(heroImage)}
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
                <CipherText text={eyebrow.toUpperCase()} active durationMs={520} className="text-[#5cc8f5]" />
              </div>

              <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-white">
                <CipherText text={headlineLead.toUpperCase()} active delayMs={60} durationMs={620} className="block" />
                <span className="block not-italic text-[#bfe8fa]">
                  <CipherText text={headlineTail.toUpperCase()} active delayMs={200} durationMs={700} />
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{intro}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${eyebrow} enquiry`)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Discuss a project
                </a>
                {ctaLink && (
                  <Link
                    href={ctaLink.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white/45"
                  >
                    {ctaLink.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Full-viewport seamless Dark -> White Daylight Morph veil */}
        <SolarHorizonTransition zIndex={5} />

        {/* Unified sunlit white orbital-space dock until Footer */}
        <div
          id="light-dock"
          className="relative z-10 overflow-hidden bg-transparent text-[#0a0c10]"
        >
          <CornerSpaceAtmosphere />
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

          <div className="relative z-10 mx-auto max-w-6xl space-y-20 px-6 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-32">
            {groups.map((group) => (
              <section key={group.heading}>
                <div className="flex flex-col justify-between gap-3 border-b border-slate-900/12 pb-6 sm:flex-row sm:items-end">
                  <EditorialSectionHeading
                    eyebrow={group.eyebrow}
                    lead={group.heading}
                    headingClassName="mt-2 font-display text-[clamp(1.75rem,3.3vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]"
                  />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {group.items.length} {group.items.length === 1 ? 'Page' : 'Pages'}
                  </span>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, idx) => (
                    <RevealItem key={item.href} index={idx} className="h-full">
                      <Link
                        href={item.href}
                        className="group flex h-full flex-col justify-between overflow-hidden rounded-none border border-slate-900/12 bg-white/96 shadow-[0_14px_36px_-26px_rgba(10,12,16,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0097d9]/50"
                      >
                        {item.image && (
                          <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={assetPath(item.image)}
                              alt={item.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#007eb5]">
                                {item.tag}
                              </span>
                              <span className="font-mono text-[10px] text-slate-400">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10]">
                              {item.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                              {item.description}
                            </p>
                          </div>

                          <div className="mt-6 flex items-center justify-between border-t border-slate-900/10 pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition group-hover:text-[#007eb5]">
                            <span>Explore page</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </Link>
                    </RevealItem>
                  ))}
                </div>
              </section>
            ))}
          </div>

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
