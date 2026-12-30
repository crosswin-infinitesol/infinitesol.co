import type { MetadataRoute } from 'next';
import { getAllIndustries, getAllServiceSlugs } from '@/lib/pages';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_SEO_ENABLED) {
    return [];
  }

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/industries`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/hire-developers`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/why-choose-infinitesol`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/careers`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/terms-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const industryRoutes: MetadataRoute.Sitemap = getAllIndustries().map((ind) => ({
    url: `${SITE_URL}${ind.href}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: slug.startsWith('hire-') ? 0.75 : 0.85,
  }));

  const aiRoutes: MetadataRoute.Sitemap = AI_SERVICE_PAGES.map((item) => ({
    url: `${SITE_URL}/services/${item.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...industryRoutes, ...aiRoutes, ...serviceRoutes];
}
