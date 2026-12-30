'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, X } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';
import { CONTACT_EMAIL } from '@/lib/utils';

export function DetailDrawer() {
  const drawer = useSceneStore((s) => s.drawer);
  const closeDrawer = useSceneStore((s) => s.closeDrawer);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (drawer) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawer, closeDrawer]);

  const accent = drawer?.accent ?? '#6e56ff';

  return (
    <AnimatePresence>
      {drawer && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-heading"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-[#04040a]/72 backdrop-blur-md"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/12 bg-[#0a0b16]/95 p-8 shadow-2xl backdrop-blur-2xl sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full opacity-25 blur-[90px]"
              style={{ background: accent }}
            />

            <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
              <span
                className="font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: accent }}
              >
                {drawer.eyebrow}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close detail panel"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-ink transition hover:border-white/40 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-8 flex-1 space-y-7">
              <h3
                id="drawer-heading"
                className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl"
              >
                {drawer.title}
              </h3>

              <p className="text-base leading-relaxed text-muted">{drawer.summary}</p>

              <div className="space-y-3 pt-2">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70">
                  Key focus areas
                </h4>
                <ul className="space-y-3">
                  {drawer.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05 }}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-sm leading-relaxed text-ink/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: accent }}
                      />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {drawer.extraSections?.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                >
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-glacier">
                    {sec.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{sec.text}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  setBriefOpen(true);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6e56ff] to-[#22f0d8] px-6 py-3.5 text-sm font-semibold text-[#06060c] transition hover:brightness-110"
              >
                Build a project brief
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  drawer.emailSubject ?? drawer.title
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-ink transition hover:border-glacier/50"
              >
                <Mail className="h-4 w-4" />
                Email us
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
