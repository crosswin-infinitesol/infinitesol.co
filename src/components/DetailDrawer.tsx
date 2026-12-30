'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, X } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';
import { BrandText } from './BrandText';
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

  return (
    <AnimatePresence>
      {drawer && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/72 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/12 bg-[#0d1016]/96 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-2xl sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5cc8f5]">
                {drawer.eyebrow}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close detail panel"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/12"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 flex-1 space-y-7">
              <h3
                id="drawer-heading"
                className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl"
              >
                {drawer.title}
              </h3>

              <p className="text-base leading-relaxed text-slate-300">
                <BrandText text={drawer.summary} />
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Key focus areas
                </h4>
                <ul className="space-y-2.5">
                  {drawer.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.04 }}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0097d9]" />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {drawer.extraSections?.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
                >
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5cc8f5]">
                    {sec.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{sec.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  setBriefOpen(true);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2f4f8] px-6 py-3.5 text-sm font-semibold text-[#0a0c10] transition hover:bg-[#5cc8f5]"
              >
                Build a project brief
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  drawer.emailSubject ?? drawer.title
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/45"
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
