import type { Metadata } from 'next';
import { HubPageTemplate } from '@/components/HubPageTemplate';
import { getCoreServices } from '@/lib/pages';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { SITE_URL } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Software, Web, Mobile & AI Services | InfiniteSol',
  description:
    'Explore InfiniteSol services across custom software, ERP, AI & IoT, UX/UI design, web & mobile applications, cloud engineering, DevOps, SEO, and marketing.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/services`,
    siteName: 'InfiniteSol',
    title: 'Software, Web, Mobile & AI Services | InfiniteSol',
    description:
      'AI-native delivery and 16 core digital engineering, product design, cloud, and AI automation services from Coimbatore, Bangalore & Abu Dhabi.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software, Web, Mobile & AI Services | InfiniteSol',
    description:
      'AI-native delivery and 16 core software, design, cloud, and AI automation services from Coimbatore, Bangalore & Abu Dhabi.',
  },
};

export default function ServicesPage() {
  const core = getCoreServices();
  const categories = Array.from(new Set(core.map((c) => c.category)));

  return (
    <HubPageTemplate
      title="Software, Web, Mobile & AI Services | InfiniteSol"
      description="Explore custom software development, ERP, AI & IoT, design, cloud, DevOps, and growth services built around your business."
      canonicalPath="/services"
      heroImage="/images/page-services.webp"
      eyebrow="Services"
      headlineLead="Engineering built"
      headlineTail="to scale."
      intro="Sixteen core services connecting custom software, product design, web and mobile apps, cloud infrastructure, and practical AI."
      ctaLink={{ label: 'Hire Dedicated Developers →', href: '/hire-developers' }}
      groups={[
        {
          eyebrow: 'Modern AI delivery',
          heading: 'AI-Native Software Delivery',
          items: AI_SERVICE_PAGES.map((item) => ({
            title: item.label,
            description: item.page.description,
            href: `/services/${item.slug}`,
            tag: item.category,
          })),
        },
        ...categories.map((cat) => ({
          eyebrow: 'Core capabilities',
          heading: cat,
          items: core
            .filter((s) => s.category === cat)
            .map((s) => ({
              title: s.label,
              description: s.page.description,
              href: s.href,
              tag: s.category,
            })),
        })),
      ]}
    />
  );
}
