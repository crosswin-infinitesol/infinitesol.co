import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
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
