import type { Metadata } from 'next';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { OFFICES } from '@/data/homepage';
import { getCompanyPage } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

const page = getCompanyPage('contact')!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/contact`,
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

export default function ContactPage() {
  return (
    <EditorialPageTemplate
      page={page}
      canonicalPath="/contact"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Contact', href: '/contact' },
      ]}
      heroImage="/images/page-contact.jpg"
      emailSubject="Project enquiry"
      primaryCtaLabel="Email info@infinitesol.co"
      afterSections={
        <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 sm:px-8 sm:pb-24">
          <div className="border-t border-slate-900/10 pt-16">
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5]">
                <span className="h-[1px] w-8 bg-[#0097d9]" />
                Offices
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]">
                India &amp;{' '}
                <span className="not-italic text-[#0082bd]">UAE offices</span>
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
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      {office.country}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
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
                      Open map
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      }
      relatedEyebrow="Quick navigation"
      relatedTitle="Explore before we talk"
      relatedLinks={[
        { label: 'Core Services', href: '/services', tag: 'Capabilities' },
        { label: 'Industries', href: '/industries', tag: 'Sectors' },
        { label: 'Hire Developers', href: '/hire-developers', tag: 'Specialists' },
        { label: 'About InfiniteSol', href: '/about', tag: 'Company' },
        { label: 'Why Choose InfiniteSol', href: '/why-choose-infinitesol', tag: 'Approach' },
        { label: 'Careers', href: '/careers', tag: 'Open Roles' },
      ]}
    />
  );
}
