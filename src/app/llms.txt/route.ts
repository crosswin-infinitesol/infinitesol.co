import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { BRANCH_OFFICES, FOUNDERS, OFFICES } from '@/data/homepage';
import { getAllIndustries, getCoreServices, getHireServices } from '@/lib/pages';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FACEBOOK_URL,
  IS_SEO_ENABLED,
  LINKEDIN_URL,
  SITE_URL,
  WHATSAPP_URL,
} from '@/lib/utils';

export const dynamic = 'force-static';

export function GET() {
  if (!IS_SEO_ENABLED) {
    return new Response('Not available while indexing is disabled.', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
      },
    });
  }

  const coreServices = getCoreServices();
  const hireServices = getHireServices();
  const industries = getAllIndustries();

  const lines: string[] = [
    '# InfiniteSol Software House',
    '',
    '> InfiniteSol (founded 2015) designs and engineers custom enterprise software, ERP systems, web and mobile applications, cloud infrastructure, and AI-driven automation. Operating from Dubai Internet City, UAE and Coimbatore, Tamil Nadu, India.',
    '',
    '## Leadership',
    ...FOUNDERS.map((f) => `- ${f.name} — ${f.role}`),
    '',
    '## Key Facts',
    `- Website: ${SITE_URL}`,
    `- Email: ${CONTACT_EMAIL}`,
    `- Phone: ${CONTACT_PHONE}`,
    `- WhatsApp: ${WHATSAPP_URL}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    `- Facebook: ${FACEBOOK_URL}`,
    ...OFFICES.map((o) => `- ${o.tag}: ${o.address}`),
    ...BRANCH_OFFICES.map((b) => `- ${b.tag} (${b.city}): ${b.address} | ${b.phone}`),
    `- Full Context Document: ${SITE_URL}/llms-full.txt`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
    '## Modern AI Engineering',
    ...AI_SERVICE_PAGES.map(
      (item) => `- [${item.label}](${SITE_URL}/services/${item.slug}): ${item.page.description}`
    ),
    '',
    '## Core Services',
    ...coreServices.map(
      (item) => `- [${item.label}](${SITE_URL}${item.href}): ${item.page.description}`
    ),
    '',
    '## Industries',
    ...industries.map(
      (item) => `- [${item.label}](${SITE_URL}${item.href}): ${item.page.description}`
    ),
    '',
    '## Hire Dedicated Developers',
    ...hireServices.map(
      (item) => `- [${item.label}](${SITE_URL}${item.href}): ${item.page.description}`
    ),
    '',
    '## Company & Legal',
    `- [About InfiniteSol](${SITE_URL}/about): Company overview, engineering hubs, and approach since 2015.`,
    `- [Why Choose InfiniteSol](${SITE_URL}/why-choose-infinitesol): How InfiniteSol scopes, builds, and supports software delivery.`,
    `- [Services Hub](${SITE_URL}/services): Directory of AI-native and core engineering services.`,
    `- [Industries Hub](${SITE_URL}/industries): Overview of six industries served.`,
    `- [Hire Developers Hub](${SITE_URL}/hire-developers): Directory of 23 dedicated specialist developer profiles.`,
    `- [Careers](${SITE_URL}/careers): Open engineering roles and how to apply.`,
    `- [Contact](${SITE_URL}/contact): Dubai and Coimbatore office details and project enquiries.`,
    `- [Privacy Policy](${SITE_URL}/privacy-policy): Privacy practices and enquiry handling.`,
    `- [Terms & Conditions](${SITE_URL}/terms-conditions): Website terms of use.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
