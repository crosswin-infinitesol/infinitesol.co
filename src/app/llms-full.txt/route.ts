import { AI_AGENTS_WE_USE, AI_SERVICE_PAGES } from '@/data/ai-pages';
import { BRANCH_OFFICES, DELIVERY_STAGES, FOUNDERS, HOME_FAQS, OFFICES, OPEN_ROLES } from '@/data/homepage';
import { extractFaqs, getAllIndustries, getCoreServices, getHireServices } from '@/lib/pages';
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
    '# InfiniteSol Software House — Full Factual Reference',
    '',
    '> Founded in 2015, InfiniteSol designs and engineers custom software, ERP systems, web and mobile applications, UX/UI design, cloud infrastructure, DevOps, data science, and AI-driven engineering workflows. Based in Dubai Internet City, UAE and Saibabacolony, Coimbatore, Tamil Nadu, India.',
    '',
    '## Leadership',
    ...FOUNDERS.map((f) => `- ${f.name} — ${f.role}`),
    '',
    '## Contact & Offices',
    `- Canonical URL: ${SITE_URL}`,
    `- Email: ${CONTACT_EMAIL}`,
    `- Phone: ${CONTACT_PHONE}`,
    `- WhatsApp: ${WHATSAPP_URL}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    `- Facebook: ${FACEBOOK_URL}`,
    ...OFFICES.map((o) => `- ${o.tag} (${o.country}): ${o.address}`),
    ...BRANCH_OFFICES.map((b) => `- ${b.tag} (${b.city}, ${b.country}): ${b.address} | ${b.phone}`),
    '',
    '## Frequently Asked Questions (Direct Answers)',
    ...HOME_FAQS.flatMap((faq) => [`### ${faq.q}`, faq.a, '']),
    '## AI-Driven Development Lifecycle (5 Stages)',
    ...DELIVERY_STAGES.map((s) => `- ${s.step} ${s.title}: ${s.description}`),
    '',
    '## AI Agents & AI-Native IDEs Used',
    ...AI_AGENTS_WE_USE.map((a) => `- ${a.name} (${a.role}): ${a.summary}`),
    '',
    '## Modern AI Engineering Pages',
    ...AI_SERVICE_PAGES.flatMap((item) => {
      const faqs = extractFaqs(item.page.sections);
      return [
        `### ${item.label}`,
        `URL: ${SITE_URL}/services/${item.slug}`,
        `Category: ${item.category}`,
        item.page.description,
        ...faqs.map((f) => `- Q: ${f.q} — A: ${f.a}`),
        '',
      ];
    }),
    '## Core Services',
    ...coreServices.flatMap((item) => [
      `### ${item.label}`,
      `URL: ${SITE_URL}${item.href} (${item.category})`,
      item.page.description,
      '',
    ]),
    '## Industries Served',
    ...industries.flatMap((item) => [
      `### ${item.label}`,
      `URL: ${SITE_URL}${item.href}`,
      item.page.description,
      '',
    ]),
    '## Dedicated Specialist Developers',
    ...hireServices.map(
      (item) => `- ${item.label} (${item.category}) — ${SITE_URL}${item.href}: ${item.page.description}`
    ),
    '',
    '## Open Engineering Roles (Careers)',
    ...OPEN_ROLES.map((r) => `- ${r.title} (${r.area}): ${r.summary} Apply via ${CONTACT_EMAIL}.`),
    '',
    '## Legal & Navigation',
    `- About: ${SITE_URL}/about`,
    `- Why Choose InfiniteSol: ${SITE_URL}/why-choose-infinitesol`,
    `- Careers: ${SITE_URL}/careers`,
    `- Contact: ${SITE_URL}/contact`,
    `- Privacy Policy: ${SITE_URL}/privacy-policy`,
    `- Terms & Conditions: ${SITE_URL}/terms-conditions`,
    `- Concise index: ${SITE_URL}/llms.txt`,
    `- XML Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
