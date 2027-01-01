'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToWorld } from './SmoothScrollProvider';
import { useSceneStore } from '@/store/useSceneStore';
import {
  assetPath,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  FACEBOOK_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from '@/lib/utils';

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const isHome = pathname === '/';

  const goWorld = (idx: number) => {
    if (!isHome) {
      router.push('/');
      return;
    }
    scrollToWorld(idx);
  };

  return (
    <footer className="relative z-20 overflow-hidden bg-[#050608] text-white">
      {/* Full-bleed atmospheric lunar horizon background — zero dead bottom gap */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath('/images/orbit-06-global.webp')}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_72%] opacity-65 brightness-75 contrast-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,6,8,0.92) 0%, rgba(5,6,8,0.78) 46%, rgba(5,6,8,0.48) 100%)',
          }}
        />
      </div>

      {/* Compact, high-contrast footer content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-16">
        {/* Top Partnership Band */}
        <div className="relative flex flex-col justify-between gap-8 border-b border-white/15 pb-10 pt-4 lg:flex-row lg:items-end lg:pb-12">
          <span aria-hidden="true" className="pointer-events-none absolute -top-1 left-0 font-mono text-[11px] font-light text-white/35">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -top-1 right-0 font-mono text-[11px] font-light text-white/35">+</span>
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5cc8f5]">
              Partnership
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,3.8vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              Build The Next Era Of
              <br />
              Digital Systems
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] sm:text-sm sm:leading-relaxed">
              Partner with InfiniteSol to engineer custom software, cloud platforms, and practical AI built around your real workflows.
            </p>
          </div>

          <div className="flex w-full max-w-[270px] flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-white bg-[#f2f4f8] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#050608] transition hover:border-[#5cc8f5] hover:bg-[#5cc8f5]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Project enquiry')}`}
              className="group inline-flex w-full items-center justify-center gap-2 border border-white/40 bg-[#050608]/65 px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:border-[#0097d9] hover:bg-[#0097d9]/18"
            >
              <span>Contact Team</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#5cc8f5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Links Row — tight balanced padding & razor-sharp contrast */}
        <div className="grid gap-10 pt-10 sm:grid-cols-12">
          <div className="space-y-4 sm:col-span-5">
            <button
              type="button"
              onClick={() => goWorld(0)}
              className="group cursor-pointer drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] focus-visible:outline-none"
              aria-label="InfiniteSol Home"
            >
              <BrandLogo />
            </button>
            <p className="font-mono text-[11.5px] uppercase leading-relaxed tracking-[0.14em] text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] sm:text-[10px]">
              © 2026 InfiniteSol Software House. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.14em] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] sm:text-[10.5px] sm:tracking-[0.16em]">
              <span>
                <span className="font-semibold text-[#5cc8f5]">India</span>{' '}
                <span className="text-slate-200">Coimbatore · Bangalore</span>
              </span>
              <span aria-hidden="true" className="text-white/30">/</span>
              <span>
                <span className="font-semibold text-[#5cc8f5]">UAE</span>{' '}
                <span className="text-slate-200">Abu Dhabi</span>
              </span>
            </div>
          </div>

          <div className="sm:col-span-4">
            <h3 className="font-display text-base font-medium text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              Quick Links
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-slate-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] sm:gap-y-2.5 sm:text-[11px]">
              <Link
                href="/"
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    goWorld(0);
                  }
                }}
                className="text-left transition hover:text-[#5cc8f5]"
              >
                Home
              </Link>
              <Link href="/services" className="text-left transition hover:text-[#5cc8f5]">
                Services
              </Link>
              <Link href="/industries" className="text-left transition hover:text-[#5cc8f5]">
                Industries
              </Link>
              <Link href="/hire-developers" className="text-left transition hover:text-[#5cc8f5]">
                Hire Developers
              </Link>
              <Link href="/about" className="text-left transition hover:text-[#5cc8f5]">
                About
              </Link>
              <Link href="/why-choose-infinitesol" className="text-left transition hover:text-[#5cc8f5]">
                Why Choose Us
              </Link>
              <Link href="/careers" className="text-left transition hover:text-[#5cc8f5]">
                Careers
              </Link>
              <Link href="/contact" className="text-left transition hover:text-[#5cc8f5]">
                Contact
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300/90 sm:gap-y-1.5 sm:text-[9.5px] sm:tracking-[0.16em]">
              <Link href="/privacy-policy" className="transition hover:text-[#5cc8f5]">
                Privacy Policy
              </Link>
              <Link href="/terms-conditions" className="transition hover:text-[#5cc8f5]">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="sm:col-span-3">
            <h3 className="font-display text-base font-medium text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-slate-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] sm:space-y-2.5 sm:text-[11px]">
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#5cc8f5]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#5cc8f5]"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition hover:text-[#5cc8f5]"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#5cc8f5]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className="transition hover:text-[#5cc8f5]">
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
