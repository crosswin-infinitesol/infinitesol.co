import type { Metadata } from 'next';
import Link from 'next/link';
import type { Graph } from 'schema-dts';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Plus } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BriefModal } from '@/components/BriefModal';
import { CipherText } from '@/components/CipherText';
import { SolarHorizonTransition } from '@/components/SolarHorizonTransition';
import { BRANCH_OFFICES, OPEN_ROLES, OFFICES } from '@/data/homepage';
import { assetPath, CONTACT_EMAIL, IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

const CAREERS_URL = `${SITE_URL}/careers`;

export const metadata: Metadata = {
  title: 'Careers at InfiniteSol | Software & Digital Engineering',
  description:
    'Explore engineering career opportunities at InfiniteSol in Python and AI, AI solution architecture, React Native and full-stack development.',
  alternates: {
    canonical: CAREERS_URL,
  },
  openGraph: {
    type: 'website',
    url: CAREERS_URL,
    siteName: 'InfiniteSol',
    title: 'Careers at InfiniteSol | Software & Digital Engineering',
    description:
      'Explore engineering career opportunities at InfiniteSol in Python and AI, AI solution architecture, React Native and full-stack development.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at InfiniteSol | Software & Digital Engineering',
    description:
      'Explore open roles across AI, Python, mobile, and full-stack engineering at InfiniteSol.',
  },
};

const APPLY_CHECKLIST = [
  'Name the role you are applying for',
  'Attach your CV',
  'Add links to relevant work or code, if available',
];

const CAREERS_FAQS = [
  {
    q: 'How do I apply for a role?',
    a: 'Email your CV to info@infinitesol.co and include the role title in the subject line.',
  },
  {
    q: 'Can I include a portfolio or GitHub profile?',
    a: 'Yes. Add links to relevant projects, product work or code so the team can understand your experience.',
  },
  {
    q: 'What should my introduction cover?',
    a: 'Briefly describe your relevant experience, the role you are applying for and the kind of work you are interested in.',
  },
];

const AMBIENT_NODES = [
  { left: '8%', top: '12%', size: 4, delay: '0s', cyan: true },
  { left: '86%', top: '18%', size: 3, delay: '1.1s', cyan: false },
  { left: '14%', top: '44%', size: 4, delay: '0.6s', cyan: true },
  { left: '91%', top: '52%', size: 3, delay: '1.8s', cyan: false },
  { left: '72%', top: '76%', size: 4, delay: '0.9s', cyan: true },
  { left: '18%', top: '86%', size: 3, delay: '2.2s', cyan: false },
];

const careersSchema: Graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${CAREERS_URL}#webpage`,
      url: CAREERS_URL,
      name: 'Careers at InfiniteSol | Software & Digital Engineering',
      description:
        'Explore engineering career opportunities at InfiniteSol in Python and AI, AI solution architecture, React Native and full-stack development.',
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
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Careers',
          item: CAREERS_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: CAREERS_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

export default function CareersPage() {
  return (
    <>
      {IS_SEO_ENABLED && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(careersSchema) }}
        />
      )}

      <Navbar />
      <BriefModal />

      <main className="relative min-h-screen bg-[#0a0c10] text-ink">
        {/* Dark atmospheric orbital hero header — fills first screen cleanly on mobile & desktop */}
        <section className="relative z-0 flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath('/images/page-careers.jpg')}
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
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300">
                <span className="h-[1px] w-6 bg-[#0097d9]" />
                <CipherText
                  text="CAREERS AT INFINITESOL"
                  active
                  durationMs={560}
                  className="text-[#5cc8f5]"
                />
              </div>

              <h1 className="font-display text-[clamp(2.15rem,4.6vw,3.95rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-white">
                <CipherText
                  text="BUILD USEFUL TECHNOLOGY."
                  active
                  delayMs={80}
                  durationMs={660}
                  className="block"
                />
                <span className="block not-italic text-[#bfe8fa]">
                  <CipherText
                    text="GROW WITH INFINITESOL"
                    active
                    delayMs={240}
                    durationMs={760}
                  />
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                Explore opportunities across AI, Python, mobile and full-stack engineering. Choose a role below, then email your CV or portfolio with the role name in the subject.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career application')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email your CV
                </a>
                <a
                  href="#open-roles"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white/45"
                >
                  View 4 Open Roles ↓
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-viewport seamless dark -> white daylight morph veil */}
        <SolarHorizonTransition zIndex={5} />

        {/* Sunlit white orbital-space theme running continuously from Open Roles up to Footer */}
        <div
          id="light-dock"
          className="relative z-10 overflow-hidden bg-transparent text-[#0a0c10]"
        >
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

          {/* Subtle animated orbital rings & satellite relay pips */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <svg
              viewBox="0 0 1200 900"
              className="absolute left-1/2 top-[28%] h-[78%] w-[108%] min-w-[920px] -translate-x-1/2 -translate-y-1/2 opacity-85"
              fill="none"
            >
              <g className="orbit-ring-slow">
                <circle
                  cx="600"
                  cy="450"
                  r="410"
                  stroke="rgba(15,23,42,0.08)"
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
                  stroke="rgba(0,151,217,0.16)"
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

          {/* Open Roles Section */}
          <section id="open-roles" className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-32">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-900/12 pb-8 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                  <span className="h-[1px] w-8 bg-[#0097d9]" />
                  Career opportunities
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-medium uppercase leading-[1.05] tracking-[-0.03em] text-[#0a0c10]">
                  Find a role that <span className="not-italic text-[#0082bd]">fits your craft</span>
                </h2>
              </div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                {OPEN_ROLES.length} Open Positions
              </span>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {OPEN_ROLES.map((role, idx) => (
                <article
                  key={role.title}
                  className="group flex flex-col justify-between rounded-none border border-slate-900/12 bg-white/90 p-7 shadow-[0_14px_38px_-26px_rgba(10,12,16,0.2)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#0097d9]/50 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                        {role.area}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#0a0c10]">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {role.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-900/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      Dubai · Coimbatore
                    </span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `Application - ${role.title}`
                      )}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition group-hover:text-[#007eb5]"
                    >
                      Apply for this role
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* How to Apply */}
          <section className="relative z-10 border-y border-slate-900/10 bg-white/55 backdrop-blur-sm">
            <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                  <span className="h-[1px] w-8 bg-[#0097d9]" />
                  How to apply
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                  Introduce yourself and the role{' '}
                  <span className="not-italic text-[#0082bd]">you have in mind</span>
                </h2>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <p className="text-base leading-relaxed text-slate-600">
                  Email{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career application')}`}
                    className="font-medium text-[#007eb5] underline-offset-4 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  with the position in your subject line. Include a short introduction and attach your CV, with a portfolio or GitHub link where relevant.
                </p>

                <ul className="space-y-3">
                  {APPLY_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-none border border-slate-900/10 bg-white/90 px-5 py-3.5 text-sm text-[#0a0c10] shadow-[0_6px_18px_-16px_rgba(10,12,16,0.18)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0097d9]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid gap-4 pt-4 sm:grid-cols-2">
                  {OFFICES.map((office) => (
                    <div
                      key={office.tag}
                      className="rounded-none border border-slate-900/10 bg-white/85 p-5"
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#007eb5]">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{office.tag}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {office.address}
                      </p>
                    </div>
                  ))}
                  {BRANCH_OFFICES.map((branch) => (
                    <div
                      key={`${branch.city}-${branch.phone}`}
                      className="rounded-none border border-slate-900/10 bg-white/85 p-5"
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#007eb5]">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{branch.city} Branch</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {branch.address}
                      </p>
                      <a
                        href={branch.phoneHref}
                        className="mt-2 inline-block font-mono text-[10.5px] font-medium text-[#0a0c10] hover:text-[#007eb5]"
                      >
                        {branch.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Common Questions (Semantic Accessible Accordions + FAQPage Schema) */}
          <section className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                <span className="h-[1px] w-8 bg-[#0097d9]" />
                Common questions
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                A few things <span className="not-italic text-[#0082bd]">to clarify</span>
              </h2>
            </div>

            <div className="divide-y divide-slate-900/12 border-y border-slate-900/12 lg:col-span-7">
              {CAREERS_FAQS.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-[#0a0c10]">
                    <span>{faq.q}</span>
                    <Plus className="h-5 w-5 shrink-0 text-[#007eb5] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Closing Career Enquiry CTA */}
          <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 sm:px-8 sm:pb-24">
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
                Career enquiries
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium uppercase leading-[1.01] tracking-[-0.03em] text-[#0a0c10]">
                Thinking about your <span className="not-italic text-[#0082bd]">next role?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600">
                Share your CV, portfolio or GitHub link and tell us which engineering challenge excites you most.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career enquiry')}`}
                  className="inline-flex items-center gap-2 rounded-none border border-[#0a0c10] bg-[#0a0c10] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#0097d9] hover:bg-[#0097d9]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {CONTACT_EMAIL}
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-none border border-slate-900/18 bg-slate-900/[0.02] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:border-[#0097d9] hover:bg-[#0097d9]/[0.08]"
                >
                  ← Back to home
                </Link>
              </div>
            </div>
          </section>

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
    </>
  );
}
