import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import {
  getAllServiceSlugs,
  getCoreServices,
  getHireServices,
  getServiceOrHire,
} from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getServiceOrHire(slug);
  if (!item) return {};
  const url = `${SITE_URL}/services/${slug}`;
  return {
    title: item.page.title,
    description: item.page.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: 'InfiniteSol',
      title: item.page.title,
      description: item.page.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: item.page.title,
      description: item.page.description,
    },
  };
}

function pickHeroImage(category: string, kind: 'service' | 'hire') {
  if (kind === 'hire') {
    if (category === 'AI & Data') return '/images/hire-ai-data.webp';
    if (category === 'Mobile') return '/images/hire-mobile.webp';
    if (category === 'Cloud & APIs') return '/images/hire-cloud-api.webp';
    return '/images/hire-web.webp';
  }
  if (category === 'AI & Data') return '/images/orbit-05-ai.webp';
  if (category === 'Design & Web' || category === 'Mobile & Apps') return '/images/orbit-03-products.webp';
  if (category === 'Growth') return '/images/page-industries.webp';
  if (category === 'Cloud & Ops') return '/images/orbit-02-systems.webp';
  return '/images/page-services.webp';
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getServiceOrHire(slug);
  if (!item) notFound();

  const relatedLinks =
    item.kind === 'service'
      ? getCoreServices()
          .filter((s) => s.slug !== slug)
          .slice(0, 6)
          .map((s) => ({ label: s.label, href: s.href, tag: s.category }))
      : getHireServices()
          .filter((s) => s.slug !== slug)
          .slice(0, 6)
          .map((s) => ({ label: s.label, href: s.href, tag: s.category }));

  const parentCrumb =
    item.kind === 'hire'
      ? { name: 'Hire Developers', href: '/hire-developers' }
      : { name: 'Services', href: '/services' };

  return (
    <EditorialPageTemplate
      page={item.page}
      canonicalPath={`/services/${slug}`}
      breadcrumbs={[
        { name: 'Home', href: '/' },
        parentCrumb,
        { name: item.label, href: `/services/${slug}` },
      ]}
      heroImage={pickHeroImage(item.category, item.kind)}
      emailSubject={`${item.label} enquiry`}
      primaryCtaLabel={item.kind === 'hire' ? 'Enquire about specialists' : 'Discuss this service'}
      serviceSchema={{
        name: item.label,
        serviceType: item.category,
      }}
      relatedEyebrow={item.kind === 'hire' ? 'More specialists' : 'More services'}
      relatedTitle={item.kind === 'hire' ? 'Explore more engineering talent' : 'Explore related services'}
      relatedLinks={relatedLinks}
      backHref={parentCrumb.href}
      backLabel={`← All ${item.kind === 'hire' ? 'specialists' : 'services'}`}
    />
  );
}
