import type { Metadata } from 'next';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { AI_SERVICE_MAP, AI_SERVICE_PAGES } from '@/data/ai-pages';
import { SITE_URL } from '@/lib/utils';

const entry = AI_SERVICE_MAP['claude-codex-development'];
const url = `${SITE_URL}/services/${entry.slug}`;

export const metadata: Metadata = {
  title: entry.page.title,
  description: entry.page.description,
  alternates: { canonical: url },
  openGraph: { type: 'website', url, siteName: 'InfiniteSol', title: entry.page.title, description: entry.page.description },
  twitter: { card: 'summary_large_image', title: entry.page.title, description: entry.page.description },
};

export default function ClaudeCodexDevelopmentPage() {
  const related = [
    ...AI_SERVICE_PAGES.filter((p) => p.slug !== entry.slug).map((p) => ({
      label: p.label,
      href: `/services/${p.slug}`,
      tag: p.category,
    })),
    { label: 'AI & IoT Solutions', href: '/services/ai-iot', tag: 'AI & Data' },
    { label: 'Hire AI Full Stack Specialists', href: '/services/hire-ai-full-stack-developers', tag: 'Specialists' },
  ];

  return (
    <EditorialPageTemplate
      page={entry.page}
      canonicalPath={`/services/${entry.slug}`}
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: entry.label, href: `/services/${entry.slug}` },
      ]}
      heroImage={entry.heroImage}
      emailSubject={entry.emailSubject}
      primaryCtaLabel={entry.primaryCtaLabel}
      serviceSchema={{ name: entry.label, serviceType: entry.serviceType }}
      relatedEyebrow="AI & spec-driven engineering"
      relatedTitle="Explore related AI capabilities"
      relatedLinks={related}
      backHref="/services"
      backLabel="← All services"
    />
  );
}
