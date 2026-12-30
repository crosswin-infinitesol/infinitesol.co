import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { SITE_URL } from '@/lib/utils';
import { JsonLd } from '@/components/JsonLd';
import { ScrollToTopOnLoad } from '@/components/ScrollToTopOnLoad';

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
  keywords: [
    'InfiniteSol',
    'custom software development',
    'AI engineering',
    'web application development',
    'mobile app development',
    'ERP solutions',
    'software company Dubai',
    'software company Coimbatore',
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/assets/favicon.png', type: 'image/png' },
      { url: '/assets/favicon.ico' },
    ],
    shortcut: '/assets/favicon.ico',
    apple: '/assets/favicon.png',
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
      'Custom software, web applications, mobile platforms, and AI automations from Dubai & Coimbatore.',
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
        <link rel="preload" as="image" href="/assets/infinitesol_logo.png" fetchPriority="high" />
      </head>
      <body className="bg-obsidian text-ink antialiased selection:bg-brand/35">
        <JsonLd />
        <ScrollToTopOnLoad />
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
