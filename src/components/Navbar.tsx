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

function normalizePath(p: string) {
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
}

const PRIMARY_MENU = [
  { index: '01', label: 'Home', href: '/', match: (p: string) => p === '/' },
  { index: '02', label: 'Services', href: '/services', match: (p: string) => p === '/services' || p.startsWith('/services/') },
  { index: '03', label: 'Industries', href: '/industries', match: (p: string) => p === '/industries' || p.startsWith('/industries/') },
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
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname || '/');
  const router = useRouter();
  const isHome = pathname === '/';

  const [menuOpen, setMenuOpen] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const activeChapter = useSceneStore((s) => s.activeChapter);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const isHomeFirstHero = isHome && activeChapter === 0 && !overLight && !menuOpen;

  useEffect(() => {
    setMenuOpen(false);
    setHeaderHidden(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    let stopTimer: ReturnType<typeof setTimeout> | null = null;
    let initialized = false;

    const clearStopTimer = () => {
      if (stopTimer) {
        clearTimeout(stopTimer);
        stopTimer = null;
      }
    };

    const onScroll = () => {
      const lightDock = document.getElementById('light-dock');
      const currentY = window.scrollY;
      let isLight = false;
      if (lightDock) {
        const r = lightDock.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // Flip polarity right as the full-viewport white veil crosses ~50% opacity
        isLight = r.top < vh * 0.58 && r.bottom > 48;
      }
      setOverLight(isLight);

      // Mobile-only auto-hide inside the light section while scrolling; slide back in on stop.
      if (!initialized) {
        initialized = true;
        lastY = currentY;
        return;
      }

      const delta = Math.abs(currentY - lastY);
      lastY = currentY;

      if (!isLight || window.innerWidth >= 768) {
        clearStopTimer();
        setHeaderHidden(false);
        return;
      }

      if (delta > 6) {
        setHeaderHidden(true);
        clearStopTimer();
        stopTimer = setTimeout(() => {
          setHeaderHidden(false);
          stopTimer = null;
        }, 240);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearStopTimer();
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
    (window as unknown as { __lenis?: { stop: () => void } }).__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (!useSceneStore.getState().briefOpen && !useSceneStore.getState().drawer) {
        document.documentElement.style.overflow = prevOverflow;
        (window as unknown as { __lenis?: { start: () => void } }).__lenis?.start();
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

  const handleMenuNavigate = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Preserve native modifier / middle-click behavior (open in new tab, etc.)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (href === '/' && isHome) {
      goHomeTop();
      return;
    }
    setMenuOpen(false);
    if (pathname === href) return;
    router.push(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[75] bg-transparent transition-transform duration-300 ease-out will-change-transform ${
          headerHidden && overLight && !menuOpen
            ? '-translate-y-full md:translate-y-0'
            : 'translate-y-0'
        }`}
      >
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
              className={`group hidden cursor-pointer items-center rounded-full border px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md transition min-[375px]:inline-flex sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                overLight && !menuOpen
                  ? 'border-slate-900/18 bg-slate-900/[0.04] text-[#0a0c10] hover:border-[#0097d9] hover:bg-[#0097d9]/10'
                  : isHomeFirstHero
                    ? 'border-white/25 bg-[#0a0c10] text-white hover:bg-[#171b24] sm:border-white/20 sm:bg-white/[0.08] sm:hover:border-white/40 sm:hover:bg-white/[0.16]'
                    : 'border-white/20 bg-white/[0.08] text-white hover:border-white/40 hover:bg-white/[0.16]'
              }`}
            >
              <span className="relative inline-flex items-center overflow-hidden">
                <svg
                  viewBox="0 0 18 10"
                  fill="none"
                  aria-hidden="true"
                  className={`absolute left-0 h-2.5 w-[13px] -translate-x-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:w-[15px] ${
                    overLight && !menuOpen ? 'text-[#007eb5]' : 'text-[#5cc8f5]'
                  }`}
                >
                  <path
                    d="M0.5 5H16.5M12.5 1L16.5 5L12.5 9"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="inline-flex items-center gap-2.5 transition-transform duration-300 ease-out group-hover:translate-x-[15px] sm:gap-3 sm:group-hover:translate-x-[17px]">
                  <span>Let&apos;s Talk</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0097d9] transition-all duration-200 ease-out group-hover:scale-0 group-hover:opacity-0"
                  />
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className={`group inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em] ${
                overLight && !menuOpen
                  ? 'bg-[#0a0c10] text-white hover:bg-slate-800'
                  : 'bg-[#f2f4f8] text-[#0a0c10] hover:bg-white'
              }`}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span
                aria-hidden="true"
                className={`flex h-3.5 w-3.5 items-center justify-center gap-[2px] transition-transform duration-300 ease-out group-hover:rotate-90 ${
                  menuOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                <span
                  className={`h-1 w-1 shrink-0 rounded-full transition-colors duration-300 ${
                    overLight && !menuOpen ? 'bg-white' : 'bg-[#0a0c10]'
                  }`}
                />
                <span
                  className={`h-1 w-1 shrink-0 rounded-full transition-colors duration-300 ${
                    menuOpen
                      ? 'bg-[#0097d9]'
                      : overLight
                        ? 'bg-white group-hover:bg-[#5cc8f5]'
                        : 'bg-[#0a0c10] group-hover:bg-[#0097d9]'
                  }`}
                />
                <span
                  className={`h-1 w-1 shrink-0 rounded-full transition-colors duration-300 ${
                    overLight && !menuOpen ? 'bg-white' : 'bg-[#0a0c10]'
                  }`}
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex h-[100dvh] flex-col justify-start overflow-y-auto overscroll-contain bg-[#0a0c10]/[0.97] px-6 py-24 sm:px-14 md:backdrop-blur-2xl"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="divide-y divide-white/10">
                  {PRIMARY_MENU.map((item) => {
                    const active = item.match(pathname);
                    return (
                      <div key={item.href}>
                        <Link
                          href={item.href}
                          onClick={(e) => handleMenuNavigate(e, item.href)}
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
                      </div>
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
                        onClick={(e) => handleMenuNavigate(e, ind.href)}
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

                <div className="hidden border-t border-white/10 pt-8 md:block">
                  <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Company &amp; Legal
                  </span>
                  <div className="flex flex-col items-start gap-2.5 text-sm text-slate-300">
                    {COMPANY_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleMenuNavigate(e, link.href)}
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
