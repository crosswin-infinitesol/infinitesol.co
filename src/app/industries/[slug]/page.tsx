import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EditorialPageTemplate } from '@/components/EditorialPageTemplate';
import { getAllIndustries, getIndustry } from '@/lib/pages';
import { SITE_URL } from '@/lib/utils';

export function generateStaticParams() {
  return getAllIndustries().map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) return {};
  const url = `${SITE_URL}/industries/${slug}`;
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

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) notFound();

  const others = getAllIndustries()
    .filter((ind) => ind.slug !== slug)
    .map((ind) => ({
      label: ind.label,
      href: ind.href,
      tag: 'Industry',
    }));

  return (
    <EditorialPageTemplate
      page={item.page}
      canonicalPath={`/industries/${slug}`}
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Industries', href: '/industries' },
        { name: item.label, href: `/industries/${slug}` },
      ]}
      heroImage={item.image}
      emailSubject={`${item.label} project enquiry`}
      primaryCtaLabel={`Discuss ${item.label}`}
      serviceSchema={{
        name: `${item.label} Software Engineering`,
        serviceType: item.label,
      }}
      relatedEyebrow="Other sectors"
      relatedTitle="Explore more industries"
      relatedLinks={others}
      backHref="/industries"
      backLabel="← All industries"
    />
  );
}
