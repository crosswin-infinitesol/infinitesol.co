import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { getCompanyPage } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

const page = getCompanyPage('terms-conditions')!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE_URL}/terms-conditions` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/terms-conditions`,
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

export default function TermsConditionsPage() {
  return (
    <EditorialPageTemplate
      page={page}
      canonicalPath="/terms-conditions"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Terms & Conditions', href: '/terms-conditions' },
      ]}
      heroImage="/images/page-terms.webp"
      emailSubject="Terms enquiry"
      primaryCtaLabel="Contact InfiniteSol"
      relatedEyebrow="Legal & company"
      relatedTitle="More information"
      relatedLinks={[
        { label: 'Privacy Policy', href: '/privacy-policy', tag: 'Legal' },
        { label: 'Contact Offices', href: '/contact', tag: 'Offices' },
        { label: 'About InfiniteSol', href: '/about', tag: 'Company' },
      ]}
    />
  );
}
