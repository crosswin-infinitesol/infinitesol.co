import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { getCompanyPage } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

const page = getCompanyPage('why-choose-infinitesol')!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE_URL}/why-choose-infinitesol` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/why-choose-infinitesol`,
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

export default function WhyChoosePage() {
  return (
    <EditorialPageTemplate
      page={page}
      canonicalPath="/why-choose-infinitesol"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Why Choose InfiniteSol', href: '/why-choose-infinitesol' },
      ]}
      heroImage="/images/page-why-choose.webp"
      emailSubject="Project enquiry"
      primaryCtaLabel="Start a conversation"
      relatedEyebrow="Explore further"
      relatedTitle="Capabilities & delivery"
      relatedLinks={[
        { label: 'About InfiniteSol', href: '/about', tag: 'Company' },
        { label: 'Core Services', href: '/services', tag: 'Services' },
        { label: 'Industries', href: '/industries', tag: 'Sectors' },
        { label: 'Hire Developers', href: '/hire-developers', tag: 'Specialists' },
        { label: 'Careers', href: '/careers', tag: 'Team' },
        { label: 'Contact', href: '/contact', tag: 'Offices' },
      ]}
    />
  );
}
