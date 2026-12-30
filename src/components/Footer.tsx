'use client';

import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToSection } from './SmoothScrollProvider';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from '@/lib/utils';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#06060c]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="group cursor-pointer focus-visible:outline-none"
            >
              <BrandLogo />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Custom software engineering, scalable AI models, cloud architecture, and platform integrations. Founded 2015 in Dubai &amp; Coimbatore.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-ink transition hover:border-glacier/50"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-ink transition hover:border-violet-soft/60"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
              {[
                ['approach', 'Approach'],
                ['capabilities', 'Capabilities'],
                ['industries', 'Industries'],
                ['ai-planning', 'AI Planning'],
                ['integrations', 'Integrations & Delivery'],
                ['stack', 'Engineering Stack'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="cursor-pointer transition hover:text-glacier"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Talk to us
            </h4>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <p>
                <a href={CONTACT_PHONE_HREF} className="text-ink hover:text-glacier">
                  {CONTACT_PHONE}
                </a>{' '}
                · Direct Line /{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-glacier hover:underline"
                >
                  WhatsApp
                </a>
              </p>
              <p className="text-xs leading-relaxed">
                Dubai Internet City — Al Shafar Tower 1, TECOM, Dubai, UAE
              </p>
              <p className="text-xs leading-relaxed">
                Coimbatore — 30/1, SRP Nagar, Saibabacolony, Tamil Nadu 641011
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <span>© 2026 InfiniteSol Software House. All rights reserved.</span>
          <span>Enterprise Digital Solutions · Dubai &amp; India</span>
        </div>
      </div>
    </footer>
  );
}
