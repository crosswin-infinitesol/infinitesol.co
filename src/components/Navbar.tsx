'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToSection } from './SmoothScrollProvider';
import { useSceneStore } from '@/store/useSceneStore';
import { MagneticButton } from './MagneticButton';

const NAV_ITEMS = [
  { id: 'approach', label: 'Approach' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'industries', label: 'Industries' },
  { id: 'ai-planning', label: 'AI Plan' },
  { id: 'integrations', label: 'Delivery' },
  { id: 'stack', label: 'Stack' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const activeChapter = useSceneStore((s) => s.activeChapter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'border-white/14 bg-[#090a16]/78 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl'
              : 'border-white/[0.08] bg-[#06060c]/40 backdrop-blur-md'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="group cursor-pointer focus-visible:outline-none"
            aria-label="InfiniteSol Home"
          >
            <BrandLogo />
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeChapter === idx + 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-white/12 bg-white/[0.07]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <MagneticButton
              variant="ghost"
              cursorHint="BRIEF"
              onClick={() => setBriefOpen(true)}
              className="hidden px-4 py-2 text-xs sm:inline-flex"
            >
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5 text-glacier" />
            </MagneticButton>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/15 bg-[#0a0b17]/95 p-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium text-ink transition hover:bg-white/[0.06]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-glacier">0{idx + 2}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setBriefOpen(true);
              }}
              className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6e56ff] to-[#22f0d8] py-3.5 text-sm font-semibold text-[#06060c]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
