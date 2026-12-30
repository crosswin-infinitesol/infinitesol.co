import type { MetadataRoute } from 'next';
import { IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';

export const dynamic = 'force-static';

const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'Meta-ExternalAgent',
];

export default function robots(): MetadataRoute.Robots {
  if (!IS_SEO_ENABLED) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
        ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
          userAgent,
          disallow: '/',
        })),
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: '/',
      })),
    ],
    host: SITE_URL,
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
