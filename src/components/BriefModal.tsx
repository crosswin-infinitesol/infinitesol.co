'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Mail, MessageSquare, X } from 'lucide-react';
import { useSceneStore } from '@/store/useSceneStore';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/utils';

const SCOPE_OPTIONS = [
  'Custom Software / ERP',
  'Web Application',
  'Mobile App (iOS / Android)',
  'AI & Automation',
  'UX/UI & Branding',
  'Cloud / DevOps',
  'Data & Analytics',
  'Digital Marketing & SEO',
];

export function BriefModal() {
  const open = useSceneStore((s) => s.briefOpen);
  const setOpen = useSceneStore((s) => s.setBriefOpen);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selected, setSelected] = useState<string[]>(['Web Application']);
  const [outline, setOutline] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const toggleScope = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const composedBody = [
    `Hello InfiniteSol team,`,
    '',
    name ? `Name: ${name}` : null,
    company ? `Organization: ${company}` : null,
    selected.length ? `Focus areas: ${selected.join(', ')}` : null,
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/76 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/12 bg-[#0f1219]/98 p-7 shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5cc8f5]">
                  Quick project brief
                </span>
                <h3
                  id="brief-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl"
                >
                  Tell us what needs to work better
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Nothing is stored on this website. Composes directly into your email, WhatsApp, or clipboard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close brief builder"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/12"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Your name
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Arjun Mehta"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0097d9] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Organization
                  </span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0097d9] focus:outline-none"
                  />
                </label>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Areas involved
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((item) => {
                    const active = selected.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleScope(item)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'border-[#0097d9] bg-[#0097d9]/18 text-[#5cc8f5]'
                            : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Rough outline
                </span>
                <textarea
                  rows={4}
                  value={outline}
                  onChange={(e) => setOutline(e.target.value)}
                  placeholder="Who uses the process today, where does work slow down, and what change would make the biggest difference?"
                  className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0097d9] focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={mailtoHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#f2f4f8] px-5 py-3.5 text-sm font-semibold text-[#0a0c10] transition hover:bg-[#5cc8f5]"
                >
                  <Mail className="h-4 w-4" />
                  Send via Email
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#0097d9]/50 bg-[#0097d9]/12 px-5 py-3.5 text-sm font-semibold text-[#5cc8f5] transition hover:bg-[#0097d9]/22"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp Brief
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white transition hover:border-white/40"
                >
                  {copied ? <Check className="h-4 w-4 text-[#5cc8f5]" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
