import type { Metadata } from 'next';
import Link from 'next/link';
import type { Graph } from 'schema-dts';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Plus } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BriefModal } from '@/components/BriefModal';
import { CipherText } from '@/components/CipherText';
import { OPEN_ROLES, OFFICES } from '@/data/homepage';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/utils';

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
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersSchema) }}
      />

      <Navbar />
      <BriefModal />

      <main className="relative min-h-screen bg-[#0a0c10] text-ink">
        {/* Subtle full-bleed atmospheric backdrop header */}
        <section className="relative overflow-hidden border-b border-white/[0.08] pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/orbit-06-global.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-35"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,12,16,0.62) 0%, rgba(10,12,16,0.72) 55%, #0a0c10 100%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#5cc8f5]">Careers</span>
            </nav>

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
                <CipherText text="BUILD USEFUL TECHNOLOGY." active delayMs={80} durationMs={660} className="block" />
                <em className="block [font-style:italic] text-[#bfe8fa]">
                  <CipherText text="GROW WITH INFINITESOL" active delayMs={240} durationMs={760} />
                </em>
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

        {/* Open Roles Section */}
        <section id="open-roles" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5cc8f5]">
                Career opportunities
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-medium uppercase leading-[1.05] tracking-[-0.03em] text-white">
                Find a role that <em className="[font-style:italic] text-[#bfe8fa]">fits your craft</em>
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              {OPEN_ROLES.length} Open Positions
            </span>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {OPEN_ROLES.map((role, idx) => (
              <article
                key={role.title}
                className="glass-panel group flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5cc8f5]">
                      {role.area}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-white">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {role.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Dubai · Coimbatore
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      `Application - ${role.title}`
                    )}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition group-hover:text-[#5cc8f5]"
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
        <section className="border-y border-white/[0.08] bg-[#0d1016]/70">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5cc8f5]">
                How to apply
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-white">
                Introduce yourself and the role{' '}
                <em className="[font-style:italic] text-[#bfe8fa]">you have in mind</em>
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-300">
                Email{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career application')}`}
                  className="text-[#5cc8f5] underline-offset-4 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                with the position in your subject line. Include a short introduction and attach your CV, with a portfolio or GitHub link where relevant.
              </p>

              <ul className="space-y-3">
                {APPLY_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-3.5 text-sm text-slate-200"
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
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f5]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{office.tag}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Common Questions (Semantic Accessible Accordions + FAQPage Schema) */}
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5cc8f5]">
              Common questions
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-white">
              A few things <em className="[font-style:italic] text-[#bfe8fa]">to clarify</em>
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {CAREERS_FAQS.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-white">
                  <span>{faq.q}</span>
                  <Plus className="h-5 w-5 shrink-0 text-[#5cc8f5] transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing Career Enquiry CTA */}
        <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8 sm:pb-32">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] px-7 py-14 text-center sm:px-14 sm:py-20">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#5cc8f5]">
              Career enquiries
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium uppercase leading-[1.01] tracking-[-0.03em] text-white">
              Thinking about your <em className="[font-style:italic] text-[#bfe8fa]">next role?</em>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              Share your CV, portfolio or GitHub link and tell us which engineering challenge excites you most.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career enquiry')}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
              >
                <Mail className="h-3.5 w-3.5" />
                {CONTACT_EMAIL}
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-white/45"
              >
                ← Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
