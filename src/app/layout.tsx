import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { assetPath, IS_SEO_ENABLED, SITE_URL } from '@/lib/utils';
import { JsonLd } from '@/components/JsonLd';
import { ScrollToTopOnLoad } from '@/components/ScrollToTopOnLoad';
import { BackToTop } from '@/components/BackToTop';

export const viewport: Viewport = {
  themeColor: '#0a0c10',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'InfiniteSol | Custom Software, Web Apps & AI Engineering',
    template: '%s | InfiniteSol',
  },
  description:
    'InfiniteSol designs and engineers custom enterprise software, mobile platforms, web applications, and AI automations. Built for reliability, speed, and scale.',
  keywords: IS_SEO_ENABLED
    ? [
        'InfiniteSol',
        'custom software development',
        'AI engineering',
        'AI-driven development lifecycle',
        'AI-DLC',
        'spec-driven development',
        'multi-agent AI development',
        'Claude & Codex engineering',
        'Amazon Kiro',
        'web application development',
        'mobile app development',
        'ERP solutions',
        'hire dedicated developers',
        'software company Coimbatore',
        'software company Bangalore',
        'software company Abu Dhabi',
      ]
    : undefined,
  robots: IS_SEO_ENABLED
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
          'max-video-preview': 0,
          'max-image-preview': 'none',
          'max-snippet': 0,
        },
      },
  other: IS_SEO_ENABLED
    ? {
        'geo.region': 'IN-TN; IN-KA; AE-AZ',
        'geo.placename': 'Coimbatore, Tamil Nadu, India; Bangalore, Karnataka, India; Abu Dhabi, UAE',
        'DC.language': 'en',
      }
    : undefined,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: assetPath('/assets/favicon.png'), type: 'image/png' },
      { url: assetPath('/assets/favicon.ico') },
    ],
    shortcut: assetPath('/assets/favicon.ico'),
    apple: assetPath('/assets/favicon.png'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'InfiniteSol',
    title: 'InfiniteSol | Custom Software, Web Apps & AI Engineering',
    description:
      'Custom software, web applications, mobile platforms, and AI automations shaped around the way your business works.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InfiniteSol | Custom Software, Web Apps & AI Engineering',
    description:
      'Custom software, web applications, mobile platforms, and AI automations from Coimbatore, Bangalore & Abu Dhabi.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preload" as="image" href={assetPath('/assets/infinitesol_logo.png')} fetchPriority="high" />
        {IS_SEO_ENABLED && (
          <>
            <link rel="alternate" type="text/plain" href={assetPath('/llms.txt')} title="InfiniteSol AI & LLM Directory" />
            <link rel="alternate" type="text/plain" href={assetPath('/llms-full.txt')} title="InfiniteSol Full Reference for AI" />
          </>
        )}
      </head>
      <body className="bg-obsidian text-ink antialiased selection:bg-brand/35">
        <JsonLd />
        <ScrollToTopOnLoad />
        <div className="film-grain" aria-hidden="true" />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
