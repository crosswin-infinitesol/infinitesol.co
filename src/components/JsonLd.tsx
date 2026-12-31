import type { Graph } from 'schema-dts';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { FOUNDERS, OFFICES } from '@/data/homepage';
import { getCoreServices } from '@/lib/pages';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FACEBOOK_URL,
  IS_SEO_ENABLED,
  LINKEDIN_URL,
  SITE_URL,
} from '@/lib/utils';

const coreServices = getCoreServices();

const schema: Graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'InfiniteSol Software House',
      alternateName: 'InfiniteSol',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/infinitesol_logo.png`,
      },
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      foundingDate: '2015',
      founder: FOUNDERS.map((f) => ({
        '@type': 'Person',
        name: f.name,
        jobTitle: f.role,
        ...(f.linkedinUrl ? { sameAs: [f.linkedinUrl] } : {}),
      })),
      sameAs: [LINKEDIN_URL, FACEBOOK_URL],
      areaServed: [
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      knowsAbout: [
        'Custom Software Development',
        'Enterprise Resource Planning (ERP)',
        'Web Application Development',
        'Mobile App Development',
        'AI Engineering & Intelligent Automation',
        'Claude & OpenAI Codex Engineering',
        'Amazon Kiro Development',
        'Spec-Driven Development',
        'AI-Driven Development Lifecycle (AI-DLC)',
        'Agentic & Multi-Agent AI Systems',
        'Cloud Engineering & DevOps',
        'Data Science & Analytics',
        'UX/UI Design',
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: CONTACT_EMAIL,
          telephone: CONTACT_PHONE,
          availableLanguage: ['English'],
          areaServed: ['AE', 'IN', 'US', 'GB'],
        },
      ],
      location: OFFICES.map((o) => ({
        '@id': `${SITE_URL}/#office-${o.city.toLowerCase().replace(/\s+/g, '-')}`,
      })),
      address: OFFICES.map((o) => ({
        '@type': 'PostalAddress',
        streetAddress: o.address,
        addressLocality: o.city,
        addressCountry: o.country === 'India' ? 'IN' : 'AE',
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software & AI Engineering Services',
        itemListElement: [
          ...AI_SERVICE_PAGES.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.label,
              url: `${SITE_URL}/services/${item.slug}`,
              serviceType: item.serviceType,
            },
          })),
          ...coreServices.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.label,
              url: `${SITE_URL}${item.href}`,
              serviceType: item.category,
            },
          })),
        ],
      },
    },
    ...OFFICES.map((office) => ({
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#office-${office.city.toLowerCase().replace(/\s+/g, '-')}`,
      name: `InfiniteSol Software House — ${office.city}`,
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/assets/infinitesol_logo.png`,
      email: CONTACT_EMAIL,
      telephone: office.phone,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      hasMap: office.mapUrl,
      areaServed: [
        { '@type': 'City', name: office.city },
        { '@type': 'Country', name: office.country },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.address,
        addressLocality: office.city,
        addressCountry: office.country === 'India' ? 'IN' : 'AE',
      },
    })),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'InfiniteSol',
      inLanguage: 'en',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      description:
        'Custom enterprise software, web applications, mobile platforms, and AI engineering from Coimbatore, Bangalore, and Abu Dhabi.',
    },
  ] as unknown as Graph['@graph'],
};

export function JsonLd() {
  if (!IS_SEO_ENABLED) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
