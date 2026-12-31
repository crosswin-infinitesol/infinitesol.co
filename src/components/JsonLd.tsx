import type { Graph } from 'schema-dts';
import { AI_SERVICE_PAGES } from '@/data/ai-pages';
import { BRANCH_OFFICES, FOUNDERS } from '@/data/homepage';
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
      location: [
        { '@id': `${SITE_URL}/#office-dubai` },
        { '@id': `${SITE_URL}/#office-coimbatore` },
        { '@id': `${SITE_URL}/#branch-coimbatore` },
        { '@id': `${SITE_URL}/#branch-bangalore` },
        { '@id': `${SITE_URL}/#branch-abu-dhabi` },
      ],
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '1202, 12th Floor, Al Shafar Tower 1, TECOM, Dubai Internet City',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'New No: 30/1, SRP Nagar, 2nd Cross Road, Saibabacolony',
          addressLocality: 'Coimbatore',
          addressRegion: 'Tamil Nadu',
          postalCode: '641011',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'No. 5, Arumuga Goundanur',
          addressLocality: 'Coimbatore',
          addressRegion: 'Tamil Nadu',
          postalCode: '641010',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '10th floor, Raheja Towers, MG Road',
          addressLocality: 'Bangalore',
          addressRegion: 'Karnataka',
          postalCode: '560001',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'Al Yasat Tower',
          addressLocality: 'Abu Dhabi',
          addressCountry: 'AE',
        },
      ],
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
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#office-dubai`,
      name: 'InfiniteSol Software House — Dubai',
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/assets/infinitesol_logo.png`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      hasMap: 'https://maps.google.com/?q=Al+Shafar+Tower+1+TECOM+Dubai+Internet+City',
      areaServed: [
        { '@type': 'City', name: 'Dubai' },
        { '@type': 'Country', name: 'United Arab Emirates' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1202, 12th Floor, Al Shafar Tower 1, TECOM, Dubai Internet City',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#office-coimbatore`,
      name: 'InfiniteSol Software House — Coimbatore',
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/assets/infinitesol_logo.png`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      hasMap: 'https://maps.google.com/?q=SRP+Nagar+Saibabacolony+Coimbatore+641011',
      areaServed: [
        { '@type': 'City', name: 'Coimbatore' },
        { '@type': 'State', name: 'Tamil Nadu' },
        { '@type': 'Country', name: 'India' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'New No: 30/1, SRP Nagar, 2nd Cross Road, Saibabacolony',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        postalCode: '641011',
        addressCountry: 'IN',
      },
    },
    ...BRANCH_OFFICES.map((branch) => ({
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#branch-${branch.city.toLowerCase().replace(/\s+/g, '-')}`,
      name: `InfiniteSol Software House — ${branch.city} Branch`,
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/assets/infinitesol_logo.png`,
      email: CONTACT_EMAIL,
      telephone: branch.phone,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      hasMap: branch.mapUrl,
      areaServed: [
        { '@type': 'City', name: branch.city },
        { '@type': 'Country', name: branch.country },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.address,
        addressLocality: branch.city,
        addressCountry: branch.country === 'India' ? 'IN' : 'AE',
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
        'Custom enterprise software, web applications, mobile platforms, and AI engineering from Dubai and Coimbatore.',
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
