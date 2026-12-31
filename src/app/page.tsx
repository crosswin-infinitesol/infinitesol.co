import type { Graph } from 'schema-dts';
import { HomePageClient } from '@/components/HomePageClient';
import { HOME_FAQS } from '@/data/homepage';
import { IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

const homeSchema: Graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'InfiniteSol | Custom Software, Web Apps & AI Engineering',
      description:
        'InfiniteSol designs and engineers custom enterprise software, mobile platforms, web applications, and AI automations from Coimbatore, Bangalore, and Abu Dhabi.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['main h1', '#ai-engineering h2', '#faq summary'],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ] as unknown as Graph['@graph'],
};

export default function HomePage() {
  return (
    <>
      {IS_SEO_ENABLED && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
        />
      )}
      <HomePageClient />
    </>
  );
}
