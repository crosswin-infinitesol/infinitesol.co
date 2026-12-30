import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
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
