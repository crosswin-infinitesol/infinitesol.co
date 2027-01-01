import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { getCompanyPage } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

const page = getCompanyPage('privacy-policy')!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/privacy-policy`,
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

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageTemplate
      page={page}
      canonicalPath="/privacy-policy"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Privacy Policy', href: '/privacy-policy' },
      ]}
      heroImage="/images/page-privacy.webp"
      emailSubject="Privacy request"
      primaryCtaLabel="Email privacy enquiry"
      relatedEyebrow="Legal & company"
      relatedTitle="More information"
      relatedLinks={[
        { label: 'Terms & Conditions', href: '/terms-conditions', tag: 'Legal' },
        { label: 'Contact Offices', href: '/contact', tag: 'Offices' },
        { label: 'About InfiniteSol', href: '/about', tag: 'Company' },
      ]}
    />
  );
}
