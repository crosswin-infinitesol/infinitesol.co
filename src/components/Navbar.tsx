'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToSection, scrollToWorld } from './SmoothScrollProvider';
import { useSceneStore } from '@/store/useSceneStore';
import { WORLD_BEATS } from '@/data/worlds';
import { CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_URL } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const [menuOpen, setMenuOpen] = useState(false);
  const [inDock, setInDock] = useState(false);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const activeChapter = useSceneStore((s) => s.activeChapter);

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setInDock(window.scrollY > 36);
        return;
      }
      const stage = document.getElementById('flight-stage');
      if (stage) {
        setInDock(stage.getBoundingClientRect().bottom < 96);
      } else {
        setInDock(window.scrollY > 40);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const jumpWorld = (idx: number) => {
    setMenuOpen(false);
    if (!isHome) {
      router.push('/');
      return;
    }
    scrollToWorld(idx);
  };

  const jumpSection = (id: string) => {
    setMenuOpen(false);
    if (!isHome) {
      router.push(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[75] transition-all duration-500 ${
          menuOpen
            ? 'bg-transparent'
            : inDock
              ? 'bg-[#0a0c10]/45 backdrop-blur-xl'
              : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-4 sm:px-9 sm:py-5"
        >
          <button
            type="button"
            onClick={() => jumpWorld(0)}
            className="group cursor-pointer rounded-full px-1 py-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] focus-visible:outline-none"
            aria-label="InfiniteSol Home"
          >
            <BrandLogo />
          </button>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}
              aria-label="Email InfiniteSol"
              className="hidden h-10 w-10 items-center justify-center rounded-full bg-white text-[#0a0c10] shadow-md transition-transform duration-300 hover:scale-105 sm:flex"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setBriefOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.16]"
            >
              <span>Let&apos;s Talk</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0097d9]" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#f2f4f8] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0a0c10] transition hover:bg-white"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className={`h-1.5 w-1.5 rounded-full bg-[#0a0c10] transition-transform ${menuOpen ? 'translate-x-1' : ''}`} />
                <span className={`h-1.5 w-1.5 rounded-full bg-[#0a0c10] transition-transform ${menuOpen ? '-translate-x-1' : ''}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#0a0c10]/96 px-6 py-24 backdrop-blur-2xl sm:px-14"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-12">
              <div className="md:col-span-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
                  InfiniteSol Capabilities
                </span>
                <div className="mt-6 divide-y divide-white/10">
                  {WORLD_BEATS.map((beat, idx) => {
                    const active = isHome && activeChapter === idx;
                    return (
                      <motion.button
                        key={beat.id}
                        type="button"
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => jumpWorld(idx)}
                        className="group flex w-full cursor-pointer items-center justify-between py-4 text-left"
                      >
                        <span className="flex items-baseline gap-5">
                          <span className="font-mono text-xs tracking-[0.2em] text-slate-500 group-hover:text-[#0097d9]">
                            {beat.index}
                          </span>
                          <span
                            className={`font-display text-3xl font-bold tracking-[-0.03em] transition-all sm:text-5xl ${
                              active
                                ? 'text-[#5cc8f5]'
                                : 'text-[#f2f4f8] group-hover:translate-x-2 group-hover:text-white'
                            }`}
                          >
                            {beat.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-[#0097d9]" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-end gap-8 md:col-span-4">
                <div className="space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Explore
                  </span>
                  <div className="flex flex-col items-start gap-2.5 text-lg font-medium text-slate-300">
                    <button
                      type="button"
                      onClick={() => jumpSection('integrations')}
                      className="cursor-pointer transition hover:text-white"
                    >
                      Integrations &amp; Delivery →
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpSection('stack')}
                      className="cursor-pointer transition hover:text-white"
                    >
                      Engineering Stack →
                    </button>
                    <Link
                      href="/careers"
                      onClick={() => setMenuOpen(false)}
                      className={`transition hover:text-[#5cc8f5] ${
                        pathname === '/careers' ? 'text-[#5cc8f5]' : 'text-white'
                      }`}
                    >
                      Careers (4 Open Roles) ↗
                    </Link>
                  </div>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Dubai · Coimbatore
                  </p>
                  <p className="text-white">{CONTACT_EMAIL}</p>
                  <p>{CONTACT_PHONE}</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-[#5cc8f5] hover:underline"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp direct
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
