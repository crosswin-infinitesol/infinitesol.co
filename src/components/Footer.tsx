'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToSection, scrollToWorld } from './SmoothScrollProvider';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from '@/lib/utils';

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const goWorld = (idx: number) => {
    if (!isHome) {
      router.push('/');
      return;
    }
    scrollToWorld(idx);
  };

  const goSection = (id: string) => {
    if (!isHome) {
      router.push(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <footer className="relative z-20 border-t border-white/[0.08] bg-[#0a0c10]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => goWorld(0)}
              className="group cursor-pointer focus-visible:outline-none"
            >
              <BrandLogo />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Custom software engineering, scalable AI models, cloud architecture, and platform integrations. Founded 2015 in Dubai &amp; Coimbatore.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="rounded-full border border-white/14 bg-white/[0.03] px-4 py-2 text-xs text-white transition hover:border-white/40"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/[0.03] px-4 py-2 text-xs text-white transition hover:border-[#0097d9]"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'Vision', action: () => goWorld(0) },
                { label: 'Systems & ERP', action: () => goWorld(1) },
                { label: 'Web & Mobile Lab', action: () => goWorld(2) },
                { label: 'Industries', action: () => goWorld(3) },
                { label: 'AI Automation Core', action: () => goWorld(4) },
                { label: 'Integrations & Delivery', action: () => goSection('integrations') },
                { label: 'Engineering Stack', action: () => goSection('stack') },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="cursor-pointer transition hover:text-[#5cc8f5]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href="/careers" className="transition hover:text-[#5cc8f5]">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Talk to us
            </h4>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>
                <a href={CONTACT_PHONE_HREF} className="text-white hover:text-[#5cc8f5]">
                  {CONTACT_PHONE}
                </a>{' '}
                · Direct Line /{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5cc8f5] hover:underline"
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

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <span>© 2026 InfiniteSol Software House. All rights reserved.</span>
          <span>Enterprise Digital Solutions · Dubai &amp; India</span>
        </div>
      </div>
    </footer>
  );
}
