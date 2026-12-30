import type { Graph } from 'schema-dts';
import { CONTACT_EMAIL, CONTACT_PHONE, FACEBOOK_URL, LINKEDIN_URL, SITE_URL } from '@/lib/utils';

const schema: Graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'InfiniteSol Software House',
      url: SITE_URL,
      logo: `${SITE_URL}/assets/infinitesol_logo.png`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      foundingDate: '2015',
      sameAs: [LINKEDIN_URL, FACEBOOK_URL],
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
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'InfiniteSol',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      description:
        'Custom enterprise software, web applications, mobile platforms, and AI engineering from Dubai and Coimbatore.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does InfiniteSol build?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'InfiniteSol designs and engineers custom software, ERP systems, web and mobile applications, UX/UI design, AI & intelligent automation, data science, cloud infrastructure, DevOps, and digital marketing solutions.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is InfiniteSol located?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'InfiniteSol operates from Dubai Internet City, Dubai, UAE and Saibabacolony, Coimbatore, Tamil Nadu, India, partnering with businesses across India and international markets.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do we start a software project with InfiniteSol?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Share a rough outline of your users, workflows, existing systems, and what needs to change via email at info@infinitesol.co, WhatsApp at +91 880 718 6799, or the interactive project brief builder.',
          },
        },
      ],
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
