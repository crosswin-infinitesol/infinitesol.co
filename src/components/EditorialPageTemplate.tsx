import Link from 'next/link';
import type { Graph } from 'schema-dts';
import { ArrowUpRight, CheckCircle2, Mail, Plus } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BriefModal } from '@/components/BriefModal';
import { MagneticCursor } from '@/components/MagneticCursor';
import { CipherText } from '@/components/CipherText';
import { BrandText } from '@/components/BrandText';
import { SolarHorizonTransition } from '@/components/SolarHorizonTransition';
import { CornerSpaceAtmosphere } from '@/components/CornerSpaceAtmosphere';
import {
  cleanCopy,
  extractFaqs,
  splitHeadline,
  type ExtractedPage,
  type PageBlock,
} from '@/lib/pages';
import { assetPath, CONTACT_EMAIL, IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface RelatedLinkItem {
  label: string;
  href: string;
  tag?: string;
}

interface EditorialPageTemplateProps {
  page: ExtractedPage;
  canonicalPath: string;
  breadcrumbs: BreadcrumbItem[];
  heroImage: string;
  heroEyebrowOverride?: string;
  emailSubject?: string;
  primaryCtaLabel?: string;
  serviceSchema?: {
    name: string;
    serviceType: string;
  };
  relatedTitle?: string;
  relatedEyebrow?: string;
  relatedLinks?: RelatedLinkItem[];
  afterSections?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
}

const AMBIENT_NODES = [
  { left: '8%', top: '16%', size: 4, delay: '0s', cyan: true },
  { left: '88%', top: '22%', size: 3, delay: '1.1s', cyan: false },
  { left: '14%', top: '52%', size: 4, delay: '0.6s', cyan: true },
  { left: '91%', top: '64%', size: 3, delay: '1.8s', cyan: false },
  { left: '72%', top: '84%', size: 4, delay: '0.9s', cyan: true },
];

type GroupedUnit =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'h2'; text: string }
  | { kind: 'cards'; items: { title: string; body: string }[] }
  | { kind: 'faqs'; items: { q: string; a: string }[] };

function groupBlocks(blocks: PageBlock[]): GroupedUnit[] {
  const units: GroupedUnit[] = [];
  let i = 0;

  while (i < blocks.length) {
    const b = blocks[i];

    if (b.type === 'faq_q' && b.text) {
      const items: { q: string; a: string }[] = [];
      while (i < blocks.length && blocks[i].type === 'faq_q') {
        const q = cleanCopy(blocks[i].text);
        const next = blocks[i + 1];
        const a = next && next.type === 'p' ? cleanCopy(next.text) : '';
        items.push({ q, a });
        i += next && next.type === 'p' ? 2 : 1;
      }
      units.push({ kind: 'faqs', items });
      continue;
    }

    if (b.type === 'h3' && b.text) {
      const items: { title: string; body: string }[] = [];
      while (i < blocks.length && blocks[i].type === 'h3') {
        const title = cleanCopy(blocks[i].text);
        const bodyParts: string[] = [];
        let j = i + 1;
        while (j < blocks.length && blocks[j].type === 'p') {
          const txt = cleanCopy(blocks[j].text);
          if (txt && !/^Chapter \d+/.test(txt)) {
            bodyParts.push(txt);
            j++;
          } else {
            break;
          }
        }
        items.push({ title, body: bodyParts.join(' ') });
        i = j;
      }
      units.push({ kind: 'cards', items });
      continue;
    }

    if (b.type === 'ul' && b.items && b.items.length > 0) {
      units.push({ kind: 'ul', items: b.items.map((it) => cleanCopy(it)) });
      i++;
      continue;
    }

    if (b.type === 'h2' && b.text) {
      units.push({ kind: 'h2', text: cleanCopy(b.text) });
      i++;
      continue;
    }

    if (b.type === 'p' && b.text) {
      units.push({ kind: 'p', text: cleanCopy(b.text) });
    }
    i++;
  }

  return units;
}

export function EditorialPageTemplate({
  page,
  canonicalPath,
  breadcrumbs,
  heroImage,
  heroEyebrowOverride,
  emailSubject,
  primaryCtaLabel = 'Discuss your project',
  serviceSchema,
  relatedTitle = 'Explore more capabilities',
  relatedEyebrow = 'Related pages',
  relatedLinks = [],
  afterSections,
  backHref = '/',
  backLabel = '← Back to home',
}: EditorialPageTemplateProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const heroSec = page.sections[0];
  const bodySections = page.sections.slice(1);
  const heroEyebrow = cleanCopy(heroEyebrowOverride ?? heroSec?.eyebrow ?? 'InfiniteSol');
  const heroHeading = splitHeadline(heroSec?.heading ?? page.title.split('|')[0]);
  const heroIntro = heroSec?.blocks
    ?.filter((b) => b.type === 'p' && b.text)
    .map((b) => cleanCopy(b.text))
    .join(' ');
  const faqs = extractFaqs(bodySections);

  const graphItems: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['main h1', 'main section:first-of-type p'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((bc, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: bc.name,
        item: `${SITE_URL}${bc.href === '/' ? '' : bc.href}`,
      })),
    },
  ];

  if (serviceSchema) {
    graphItems.push({
      '@type': 'Service',
      name: serviceSchema.name,
      serviceType: serviceSchema.serviceType,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Coimbatore' },
        { '@type': 'City', name: 'Bangalore' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'City', name: 'Abu Dhabi' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      description: page.description,
      url: canonicalUrl,
    });
  }

  if (faqs.length > 0) {
    graphItems.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  const schema: Graph = {
    '@context': 'https://schema.org',
    '@graph': graphItems as unknown as Graph['@graph'],
  };

  const subject = emailSubject ?? `${page.title.split('|')[0].trim()} enquiry`;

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
        {/* Dark atmospheric orbital hero header — fills first screen cleanly on mobile & desktop */}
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
                <CipherText
                  text={heroEyebrow.toUpperCase()}
                  active
                  durationMs={520}
                  className="text-[#5cc8f5]"
                />
              </div>

              <h1 className="font-display text-[clamp(2.05rem,4.4vw,3.75rem)] font-medium uppercase leading-[1.04] tracking-[-0.03em] text-white">
                <CipherText
                  text={heroHeading.lead.toUpperCase()}
                  active
                  delayMs={60}
                  durationMs={620}
                  className="block"
                />
                {heroHeading.tail && (
                  <span className="block not-italic text-[#bfe8fa]">
                    <CipherText
                      text={heroHeading.tail.toUpperCase()}
                      active
                      delayMs={200}
                      durationMs={700}
                    />
                  </span>
                )}
              </h1>

              {heroIntro && (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                  {heroIntro}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {primaryCtaLabel}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white/45"
                >
                  Contact Offices →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Full-viewport seamless Dark -> White Daylight Morph veil */}
        <SolarHorizonTransition zIndex={5} />

        {/* Unified sunlit white orbital-space theme until Footer */}
        <div
          id="light-dock"
          className="relative z-10 overflow-hidden bg-transparent text-[#0a0c10]"
        >
          <CornerSpaceAtmosphere />
          {/* Fine architectural telemetry grid */}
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

          {/* Subtle orbital continuity layer */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <svg
              viewBox="0 0 1200 900"
              className="absolute left-1/2 top-[34%] h-[78%] w-[108%] min-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-80"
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

          {/* Dynamic Structured Sections */}
          <div className="relative z-10 divide-y divide-slate-900/10">
            {bodySections.map((sec, sIdx) => {
              const units = groupBlocks(sec.blocks ?? []);
              const isFaqSection = units.some((u) => u.kind === 'faqs');
              const isCardSection = units.some((u) => u.kind === 'cards');
              const eyebrow = cleanCopy(sec.eyebrow);
              const heading = splitHeadline(sec.heading ?? '');

              return (
                <section
                  key={`${sIdx}-${sec.heading ?? 'sec'}`}
                  className={`mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24 ${
                    sIdx === 0 ? 'pt-24 sm:pt-32' : ''
                  }`}
                >
                  {isFaqSection ? (
                    <div className="grid gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        {eyebrow && (
                          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                            <span className="h-[1px] w-8 bg-[#0097d9]" />
                            {eyebrow}
                          </span>
                        )}
                        {sec.heading && (
                          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                            {heading.lead}{' '}
                            {heading.tail && (
                              <span className="not-italic text-[#0082bd]">{heading.tail}</span>
                            )}
                          </h2>
                        )}
                      </div>

                      <div className="divide-y divide-slate-900/12 border-y border-slate-900/12 lg:col-span-7">
                        {units.map((u, uIdx) =>
                          u.kind === 'faqs'
                            ? u.items.map((faq) => (
                                <details key={faq.q} className="group py-5">
                                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-[#0a0c10]">
                                    <span>{faq.q}</span>
                                    <Plus className="h-5 w-5 shrink-0 text-[#007eb5] transition-transform duration-300 group-open:rotate-45" />
                                  </summary>
                                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                                    {faq.a}
                                  </p>
                                </details>
                              ))
                            : u.kind === 'p' ? (
                                <p key={uIdx} className="py-4 text-sm leading-relaxed text-slate-600">
                                  {u.text}
                                </p>
                              ) : null
                        )}
                      </div>
                    </div>
                  ) : isCardSection ? (
                    <div>
                      <div className="max-w-2xl">
                        {eyebrow && (
                          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                            <span className="h-[1px] w-8 bg-[#0097d9]" />
                            {eyebrow}
                          </span>
                        )}
                        {sec.heading && (
                          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-medium uppercase leading-[1.05] tracking-[-0.03em] text-[#0a0c10]">
                            {heading.lead}{' '}
                            {heading.tail && (
                              <span className="not-italic text-[#0082bd]">{heading.tail}</span>
                            )}
                          </h2>
                        )}
                      </div>

                      <div className="mt-10 space-y-6">
                        {units.map((u, uIdx) => {
                          if (u.kind === 'p') {
                            return (
                              <p key={uIdx} className="max-w-3xl text-base leading-relaxed text-slate-600">
                                {u.text}
                              </p>
                            );
                          }
                          if (u.kind === 'cards') {
                            return (
                              <div key={uIdx} className="grid gap-4 md:grid-cols-2">
                                {u.items.map((card, cIdx) => (
                                  <article
                                    key={`${cIdx}-${card.title}`}
                                    className="rounded-none border border-slate-900/12 bg-white/90 p-6 shadow-[0_12px_32px_-24px_rgba(10,12,16,0.18)] backdrop-blur-md sm:p-7"
                                  >
                                    <div className="flex items-center justify-between gap-4">
                                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#007eb5]">
                                        {String(cIdx + 1).padStart(2, '0')}
                                      </span>
                                      <span className="h-1.5 w-1.5 rounded-full bg-[#0097d9]" />
                                    </div>
                                    <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10]">
                                      {card.title}
                                    </h3>
                                    {card.body && (
                                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                                        {card.body}
                                      </p>
                                    )}
                                  </article>
                                ))}
                              </div>
                            );
                          }
                          if (u.kind === 'ul') {
                            return (
                              <ul key={uIdx} className="grid gap-3 sm:grid-cols-2">
                                {u.items.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-3 rounded-none border border-slate-900/10 bg-white/90 px-5 py-3.5 text-sm text-[#0a0c10]"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0097d9]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="grid gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        {eyebrow && (
                          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                            <span className="h-[1px] w-8 bg-[#0097d9]" />
                            {eyebrow}
                          </span>
                        )}
                        {sec.heading && (
                          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                            {heading.lead}{' '}
                            {heading.tail && (
                              <span className="not-italic text-[#0082bd]">{heading.tail}</span>
                            )}
                          </h2>
                        )}
                      </div>

                      <div className="space-y-4 lg:col-span-7">
                        {units.map((u, uIdx) => {
                          if (u.kind === 'h2') {
                            return (
                              <h3
                                key={uIdx}
                                className="pt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0a0c10]"
                              >
                                {u.text}
                              </h3>
                            );
                          }
                          if (u.kind === 'p') {
                            const isChapterTag = /^Chapter \d+/.test(u.text);
                            return (
                              <p
                                key={uIdx}
                                className={
                                  isChapterTag
                                    ? 'pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]'
                                    : 'text-base leading-relaxed text-slate-600'
                                }
                              >
                                {u.text}
                              </p>
                            );
                          }
                          if (u.kind === 'ul') {
                            return (
                              <ul key={uIdx} className="space-y-2.5 pt-2">
                                {u.items.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-3 rounded-none border border-slate-900/10 bg-white/90 px-5 py-3.5 text-sm text-[#0a0c10] shadow-[0_6px_18px_-16px_rgba(10,12,16,0.16)]"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0097d9]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {afterSections}

          {/* Related cross-links strip for strong internal SEO */}
          {relatedLinks.length > 0 && (
            <section className="relative z-10 mx-auto max-w-6xl border-t border-slate-900/10 px-6 py-16 sm:px-8">
              <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                    <span className="h-[1px] w-8 bg-[#0097d9]" />
                    {relatedEyebrow}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-medium uppercase tracking-[-0.025em] text-[#0a0c10] sm:text-3xl">
                    <BrandText text={relatedTitle} />
                  </h2>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between gap-3 border border-slate-900/12 bg-white/88 px-5 py-4 transition hover:-translate-y-0.5 hover:border-[#0097d9]/50"
                  >
                    <div className="min-w-0">
                      {link.tag && (
                        <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#007eb5]">
                          {link.tag}
                        </span>
                      )}
                      <span className="mt-0.5 block truncate font-display text-base font-semibold text-[#0a0c10]">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0097d9]" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Closing architectural CTA block */}
          <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-4 sm:px-8 sm:pb-24">
            <div className="relative overflow-hidden border border-slate-900/14 bg-white/90 px-7 py-14 text-center shadow-[0_26px_64px_-34px_rgba(10,12,16,0.22)] backdrop-blur-md sm:px-14 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0097d9]/75 to-transparent"
              />
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 font-mono text-[11px] font-light text-slate-400">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2.5 font-mono text-[11px] font-light text-slate-400">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[11px] font-light text-slate-400">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[11px] font-light text-slate-400">+</span>

              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#007eb5]">
                Start a conversation
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(1.95rem,4.1vw,3.3rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-[#0a0c10]">
                Ready to plan your{' '}
                <span className="not-italic text-[#0082bd]">next build?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600">
                Share a rough outline of your process, system constraints, or product idea. We will map the first practical step together.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}
                  className="inline-flex items-center gap-2 rounded-none border border-[#0a0c10] bg-[#0a0c10] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#0097d9] hover:bg-[#0097d9]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {CONTACT_EMAIL}
                </a>
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-2 rounded-none border border-slate-900/18 bg-slate-900/[0.02] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:border-[#0097d9] hover:bg-[#0097d9]/[0.08]"
                >
                  {backLabel}
                </Link>
              </div>
            </div>
          </section>

          {/* Bottom curved transition seam into dark Footer */}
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
