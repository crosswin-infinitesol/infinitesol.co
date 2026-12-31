import type { Metadata } from 'next';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { FOUNDERS, OFFICES } from '@/data/homepage';
import { getCompanyPage } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

const page = getCompanyPage('about')!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/about`,
    siteName: 'InfiniteSol',
    title: page.title,
    description: page.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: page.title,
    description: page.description,
  },
};

export default function AboutPage() {
  return (
    <EditorialPageTemplate
      page={page}
      canonicalPath="/about"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
      ]}
      heroImage="/images/page-about.jpg"
      emailSubject="Introduction to InfiniteSol"
      primaryCtaLabel="Talk to our team"
      afterSections={
        <div className="relative z-10 mx-auto max-w-6xl space-y-20 px-6 pb-20 sm:px-8 sm:pb-24">
          {/* Leadership / Founders */}
          <section className="grid gap-10 border-t border-slate-900/10 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                <span className="h-[1px] w-8 bg-[#0097d9]" />
                Leadership
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                Founded by{' '}
                <span className="not-italic text-[#0082bd]">hands-on leaders</span>
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {FOUNDERS.map((founder, idx) => (
                <article
                  key={founder.name}
                  className="relative flex flex-col justify-between rounded-none border border-slate-900/12 bg-white/95 p-6 shadow-[0_12px_32px_-24px_rgba(10,12,16,0.18)] sm:p-7"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2 font-mono text-[10px] font-light text-slate-300">+</span>
                  <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] font-light text-slate-300">+</span>
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#007eb5]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0097d9]" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0a0c10]">
                      {founder.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                      {founder.role}
                    </p>
                  </div>

                  {founder.linkedinUrl && (
                    <a
                      href={founder.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-1 border-t border-slate-900/10 pt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#007eb5] hover:underline"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Offices across India & UAE */}
          <section className="border-t border-slate-900/10 pt-16">
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                <span className="h-[1px] w-8 bg-[#0097d9]" />
                Offices
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                India &amp;{' '}
                <span className="not-italic text-[#0082bd]">UAE locations</span>
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {OFFICES.map((office) => (
                <article
                  key={`${office.city}-${office.phone}`}
                  className="flex flex-col justify-between rounded-none border border-slate-900/12 bg-white/95 p-6 shadow-[0_12px_32px_-24px_rgba(10,12,16,0.18)]"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#007eb5]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{office.code} · {office.country === 'India' ? 'INDIA' : 'UAE'}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-[#0a0c10]">
                      {office.city}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {office.address}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-3.5">
                    <a
                      href={office.phoneHref}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#0a0c10] transition hover:text-[#007eb5]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#007eb5]" />
                      {office.phone}
                    </a>
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#007eb5] hover:underline"
                    >
                      Map
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      }
      relatedEyebrow="Company"
      relatedTitle="Learn more about InfiniteSol"
      relatedLinks={[
        { label: 'Why Choose InfiniteSol', href: '/why-choose-infinitesol', tag: 'Approach' },
        { label: 'Explore Services', href: '/services', tag: 'Capabilities' },
        { label: 'Industries We Serve', href: '/industries', tag: 'Sectors' },
        { label: 'Careers (4 Open Roles)', href: '/careers', tag: 'Team' },
        { label: 'Hire Developers', href: '/hire-developers', tag: 'Talent' },
        { label: 'Contact Offices', href: '/contact', tag: 'Offices' },
      ]}
    />
  );
}
