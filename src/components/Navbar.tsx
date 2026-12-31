'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToWorld } from './SmoothScrollProvider';
import { useSceneStore } from '@/store/useSceneStore';
import { CONTACT_EMAIL } from '@/lib/utils';

const PRIMARY_MENU = [
  { index: '01', label: 'Home', href: '/', match: (p: string) => p === '/' },
  { index: '02', label: 'Services', href: '/services', match: (p: string) => p.startsWith('/services') },
  { index: '03', label: 'Industries', href: '/industries', match: (p: string) => p.startsWith('/industries') },
  { index: '04', label: 'Hire Developers', href: '/hire-developers', match: (p: string) => p === '/hire-developers' },
  { index: '05', label: 'About', href: '/about', match: (p: string) => p === '/about' },
  { index: '06', label: 'Careers', href: '/careers', match: (p: string) => p === '/careers' },
  { index: '07', label: 'Contact', href: '/contact', match: (p: string) => p === '/contact' },
];

const INDUSTRY_LINKS = [
  { label: 'FinTech', href: '/industries/fintech' },
  { label: 'HealthTech', href: '/industries/healthtech' },
  { label: 'EdTech', href: '/industries/edtech' },
  { label: 'E-Commerce', href: '/industries/ecommerce' },
  { label: 'Logistics', href: '/industries/logistics' },
  { label: 'Telecom', href: '/industries/telecom' },
];

const COMPANY_LINKS = [
  { label: 'Why Choose InfiniteSol', href: '/why-choose-infinitesol' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
];

function setBrowserThemeColor(color: string) {
  const tags = document.querySelectorAll('meta[name="theme-color"]');
  if (tags.length > 0) {
    tags.forEach((tag) => tag.setAttribute('content', color));
  } else {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = color;
    document.head.appendChild(meta);
  }
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const [menuOpen, setMenuOpen] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const activeChapter = useSceneStore((s) => s.activeChapter);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const isHomeFirstHero = isHome && activeChapter === 0 && !overLight && !menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const lightDock = document.getElementById('light-dock');
      if (lightDock) {
        const r = lightDock.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // Flip polarity right as the full-viewport white veil crosses ~50% opacity
        const isLight = r.top < vh * 0.58 && r.bottom > 48;
        setOverLight(isLight);
      } else {
        setOverLight(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.documentElement.dataset.surface = 'dark';
      setBrowserThemeColor('#0a0c10');
    };
  }, [pathname]);

  useEffect(() => {
    const isLightBar = overLight && !menuOpen;
    document.documentElement.dataset.surface = isLightBar ? 'light' : 'dark';
    setBrowserThemeColor(isLightBar ? '#f3f6fa' : '#0a0c10');
  }, [overLight, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (!useSceneStore.getState().briefOpen && !useSceneStore.getState().drawer) {
        document.documentElement.style.overflow = prevOverflow;
        lenis?.start();
      }
    };
  }, [menuOpen]);

  const goHomeTop = () => {
    setMenuOpen(false);
    if (!isHome) {
      router.push('/');
      return;
    }
    scrollToWorld(0);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[75] bg-transparent">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 px-3.5 py-3.5 sm:px-9 sm:py-5"
        >
          <button
            type="button"
            onClick={goHomeTop}
            className={`group shrink-0 cursor-pointer rounded-full px-0.5 py-1 focus-visible:outline-none sm:px-1 ${
              overLight && !menuOpen ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
            }`}
            aria-label="InfiniteSol Home"
          >
            <BrandLogo />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}
              aria-label="Email InfiniteSol"
              className={`hidden h-10 w-10 items-center justify-center rounded-full shadow-md transition-all duration-300 hover:scale-105 sm:flex ${
                overLight && !menuOpen
                  ? 'bg-[#0a0c10] text-white'
                  : 'bg-white text-[#0a0c10]'
              }`}
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setBriefOpen(true);
              }}
              className={`hidden cursor-pointer items-center gap-2 rounded-full border px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md transition min-[375px]:inline-flex sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                overLight && !menuOpen
                  ? 'border-slate-900/18 bg-slate-900/[0.04] text-[#0a0c10] hover:border-[#0097d9] hover:bg-[#0097d9]/10'
                  : isHomeFirstHero
                    ? 'border-white/25 bg-[#0a0c10] text-white hover:bg-[#171b24] sm:border-white/20 sm:bg-white/[0.08] sm:hover:border-white/40 sm:hover:bg-white/[0.16]'
                    : 'border-white/20 bg-white/[0.08] text-white hover:border-white/40 hover:bg-white/[0.16]'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0097d9]" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                overLight && !menuOpen
                  ? 'bg-[#0a0c10] text-white hover:bg-slate-800'
                  : 'bg-[#f2f4f8] text-[#0a0c10] hover:bg-white'
              }`}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-transform ${
                    overLight && !menuOpen ? 'bg-white' : 'bg-[#0a0c10]'
                  } ${menuOpen ? 'translate-x-1' : ''}`}
                />
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-transform ${
                    overLight && !menuOpen ? 'bg-white' : 'bg-[#0a0c10]'
                  } ${menuOpen ? '-translate-x-1' : ''}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#0a0c10]/96 px-6 py-24 backdrop-blur-2xl sm:px-14"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="divide-y divide-white/10">
                  {PRIMARY_MENU.map((item, idx) => {
                    const active = item.match(pathname);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.035 }}
                      >
                        <Link
                          href={item.href}
                          onClick={(e) => {
                            if (item.href === '/' && isHome) {
                              e.preventDefault();
                              goHomeTop();
                            } else if (pathname === item.href) {
                              setMenuOpen(false);
                            }
                          }}
                          className="group flex w-full touch-manipulation items-center justify-between py-3.5 text-left"
                        >
                          <span className="flex items-baseline gap-5">
                            <span className="font-mono text-xs tracking-[0.2em] text-slate-500 group-hover:text-[#0097d9]">
                              {item.index}
                            </span>
                            <span
                              className={`font-display text-3xl font-medium tracking-[-0.03em] transition-all sm:text-[2.6rem] ${
                                active
                                  ? 'text-[#5cc8f5]'
                                  : 'text-[#f2f4f8] group-hover:translate-x-2 group-hover:text-white'
                              }`}
                            >
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0097d9]" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-start gap-10 md:col-span-5 md:pl-6 md:pt-4">
                <div>
                  <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Industries
                  </span>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium">
                    {INDUSTRY_LINKS.map((ind) => (
                      <Link
                        key={ind.href}
                        href={ind.href}
                        onClick={() => {
                          if (pathname === ind.href) setMenuOpen(false);
                        }}
                        className={`inline-flex touch-manipulation items-center gap-1.5 transition hover:text-[#5cc8f5] ${
                          pathname === ind.href ? 'text-[#5cc8f5]' : 'text-slate-200'
                        }`}
                      >
                        <span>{ind.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Company &amp; Legal
                  </span>
                  <div className="flex flex-col items-start gap-2.5 text-sm text-slate-300">
                    {COMPANY_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => {
                          if (pathname === link.href) setMenuOpen(false);
                        }}
                        className={`touch-manipulation transition hover:text-[#5cc8f5] ${
                          pathname === link.href ? 'text-[#5cc8f5]' : 'text-slate-300'
                        }`}
                      >
                        {link.label.includes('InfiniteSol') ? (
                          <>
                            {link.label} ↗
                          </>
                        ) : (
                          `${link.label} ↗`
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
