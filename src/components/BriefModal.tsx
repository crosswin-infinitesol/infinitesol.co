'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MessageSquare, X } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/utils';

// Machined chamfered octagonal spacecraft hull silhouette
const HULL_CLIP =
  'polygon(22px 0%, calc(100% - 22px) 0%, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0% calc(100% - 22px), 0% 22px)';

const CTA_CLIP =
  'polygon(10px 0%, 100% 0%, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0% 100%, 0% 10px)';

export function BriefModal() {
  const open = useSceneStore((s) => s.briefOpen);
  const setOpen = useSceneStore((s) => s.setBriefOpen);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [outline, setOutline] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const composedBody = [
    `Hello InfiniteSol team,`,
    '',
    name ? `Name: ${name}` : null,
    company ? `Organization: ${company}` : null,
    '',
    `What needs to work better:`,
    outline.trim() || '(Rough outline here)',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Project enquiry${company ? ` — ${company}` : ''}`
  )}&body=${encodeURIComponent(composedBody)}`;

  const waHref = `${WHATSAPP_URL}?text=${encodeURIComponent(composedBody)}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-title"
        >
          {/* Translucent frosted backdrop — fades out immediately with the modal on close */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' } }}
            transition={{ duration: reducedMotion ? 0 : 0.24 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/22 backdrop-blur-[2px]"
          />

          {/* Outer glowing chamfered hull frame — expands smoothly from center on open & shrinks back on close */}
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.78, transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] } }
            }
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'center center',
              clipPath: HULL_CLIP,
              background:
                'linear-gradient(145deg, rgba(92,200,245,0.65) 0%, rgba(255,255,255,0.16) 28%, rgba(255,255,255,0.08) 70%, rgba(0,151,217,0.5) 100%)',
            }}
            className="relative z-10 w-full max-w-2xl p-px shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95),0_0_42px_-18px_rgba(0,151,217,0.45)]"
          >
            {/* Inner translucent machined glass spacecraft console */}
            <div
              className="relative max-h-[90dvh] w-full overflow-hidden bg-[#0a0d13]/82 backdrop-blur-xl"
              style={{ clipPath: HULL_CLIP }}
            >
              {/* Subtle recessed cockpit micro-grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                }}
              />

              {/* Soft overhead cockpit ambient bloom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-44"
                style={{
                  background:
                    'radial-gradient(60% 100% at 50% 0%, rgba(0,151,217,0.14) 0%, rgba(10,13,19,0) 78%)',
                }}
              />

              {/* Inner console content */}
              <div className="relative z-10 max-h-[90dvh] overflow-y-auto p-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:p-9">
                {/* Top cockpit status strip */}
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5cc8f5]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cc8f5] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cc8f5]" />
                    </span>
                    COMMS BAY · READY
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close brief builder"
                    className="group inline-flex cursor-pointer items-center gap-2 border border-white/18 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-300 transition hover:border-[#5cc8f5] hover:bg-[#0097d9]/18 hover:text-white"
                  >
                    <span className="hidden sm:inline">ESC</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div>
                  <h3
                    id="brief-title"
                    className="font-display text-2xl font-medium uppercase leading-[1.06] tracking-[-0.025em] text-white sm:text-[1.9rem]"
                  >
                    Tell us what needs to{' '}
                    <span className="text-[#bfe8fa]">work better</span>
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-400">
                    Nothing is stored on this website. Composes directly into your email or WhatsApp.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-slate-400">
                        01 · Your name
                      </span>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Jerome"
                        className="w-full rounded-none border border-white/14 bg-white/[0.035] px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-[#5cc8f5] focus:bg-[#0097d9]/[0.06] focus:outline-none sm:text-sm"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-slate-400">
                        02 · Organization
                      </span>
                      <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or team"
                        className="w-full rounded-none border border-white/14 bg-white/[0.035] px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-[#5cc8f5] focus:bg-[#0097d9]/[0.06] focus:outline-none sm:text-sm"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-slate-400">
                      03 · Rough outline
                    </span>
                    <textarea
                      rows={4}
                      value={outline}
                      onChange={(e) => setOutline(e.target.value)}
                      placeholder="Who uses the process today, where does work slow down, and what change would make the biggest difference?"
                      className="w-full resize-none rounded-none border border-white/14 bg-white/[0.035] px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-[#5cc8f5] focus:bg-[#0097d9]/[0.06] focus:outline-none sm:text-sm"
                    />
                  </label>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <a
                      href={mailtoHref}
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-[#f2f4f8] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                      style={{ clipPath: CTA_CLIP }}
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                    <div
                      className="flex-1 bg-[#5cc8f5]/60 p-px transition hover:bg-[#5cc8f5]"
                      style={{ clipPath: CTA_CLIP }}
                    >
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-full w-full items-center justify-center gap-2 bg-[#0b1822] px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5cc8f5] transition hover:bg-[#0d2738]"
                        style={{ clipPath: CTA_CLIP }}
                      >
                        <MessageSquare className="h-4 w-4" />
                        WhatsApp Brief
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
