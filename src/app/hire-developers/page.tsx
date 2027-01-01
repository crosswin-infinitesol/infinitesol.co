import type { Metadata } from 'next';
import { HubPageTemplate } from '@/components/HubPageTemplate';
import { getHireServices } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Hire Dedicated Software & AI Developers | InfiniteSol',
  description:
    'Discuss dedicated engineering needs across AI full-stack, React, Next.js, Node.js, Python, .NET, Java, Flutter, iOS, Android, AWS, Azure, and DevOps.',
  alternates: { canonical: `${SITE_URL}/hire-developers` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/hire-developers`,
    siteName: 'InfiniteSol',
    title: 'Hire Dedicated Software & AI Developers | InfiniteSol',
    description:
      '23 specialist engineering profiles across AI & Data, Web, Mobile, and Cloud & APIs.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Dedicated Software & AI Developers | InfiniteSol',
    description:
      '23 specialist engineering profiles across AI & Data, Web, Mobile, and Cloud & APIs.',
  },
};

export default function HireDevelopersPage() {
  const hire = getHireServices();
  const categories = Array.from(new Set(hire.map((h) => h.category)));

  return (
    <HubPageTemplate
      title="Hire Dedicated Software & AI Developers | InfiniteSol"
      description="Explore 23 specialist engineering profiles across AI & Data, Web, Mobile, and Cloud & APIs."
      canonicalPath="/hire-developers"
      heroImage="/images/page-hire.webp"
      eyebrow="Hire Developers"
      headlineLead="Specialist talent"
      headlineTail="around your stack."
      intro="Add focused engineering expertise across web, mobile, cloud, APIs, and AI delivery — scoped transparently around your codebase and roadmap."
      ctaLink={{ label: 'Explore Core Services →', href: '/services' }}
      groups={categories.map((cat) => ({
        eyebrow: 'Dedicated specialists',
        heading: cat,
        items: hire
          .filter((h) => h.category === cat)
          .map((h) => ({
            title: h.label,
            description: h.page.description,
            href: h.href,
            tag: h.category,
          })),
      }))}
    />
  );
}
