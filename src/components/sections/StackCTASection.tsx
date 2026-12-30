'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Mail, MessageSquare } from 'lucide-react';
import { OFFICES, OPEN_ROLES, TECH_CATEGORIES } from '@/data/homepage';
import { useSceneStore } from '@/store/useSceneStore';
import { MagneticButton } from '@/components/MagneticButton';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, WHATSAPP_URL } from '@/lib/utils';

export function StackCTASection() {
  const [activeTab, setActiveTab] = useState(TECH_CATEGORIES[0].id);
  const openDrawer = useSceneStore((s) => s.openDrawer);
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  const current =
    TECH_CATEGORIES.find((c) => c.id === activeTab) ?? TECH_CATEGORIES[0];

  return (
    <section id="stack" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5cc8f5]">
              <span className="h-[1px] w-8 bg-[#0097d9]" />
              Engineering Capabilities
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.95rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-white">
              Technology with{' '}
              <em className="text-prism [font-style:italic]">a purpose</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Choose a skill to explore how it fits your project. The right stack starts with your users, existing systems and the way the software needs to operate.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Technology categories"
            className="glass-panel inline-flex w-fit flex-wrap gap-1 rounded-full p-1.5"
          >
            {TECH_CATEGORIES.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-[#0a0c10]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f2f4f8]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {current.skills.map((skill, idx) => (
              <motion.button
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.035 }}
                onPointerEnter={() => setCursorLabel('SKILL')}
                onPointerLeave={() => setCursorLabel('')}
                onClick={() =>
                  openDrawer({
                    eyebrow: `${current.label} Expertise`,
                    title: `${skill.name} engineering`,
                    summary: `${skill.summary} Discuss the work with InfiniteSol to agree scope, architecture and delivery responsibilities.`,
                    bullets: skill.focus,
                    accent: '#0097d9',
                    emailSubject: `${skill.name} project enquiry`,
                  })
                }
                className="glass-panel group flex cursor-pointer items-start gap-4 rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2f4f8] p-2 transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={skill.logo}
                    alt={skill.name}
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white">
                      {skill.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5cc8f5]" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {skill.summary}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Open Engineering Roles */}
        <div className="mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                <Briefcase className="h-3.5 w-3.5 text-[#5cc8f5]" />
                Careers at InfiniteSol
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[-0.025em] text-white sm:text-3xl">
                Build useful technology. <em className="[font-style:italic] text-slate-300">Grow with us.</em>
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              4 Open Positions
            </span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OPEN_ROLES.map((role) => (
              <a
                key={role.title}
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  `Application - ${role.title}`
                )}`}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f5]">
                    {role.area}
                  </span>
                  <h4 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                    {role.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {role.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition group-hover:text-[#5cc8f5]">
                  Apply via email
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="mt-24 flex flex-col items-center text-center sm:mt-32">
          <div className="glass-panel relative w-full overflow-hidden rounded-[2.25rem] px-6 py-16 sm:px-14 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[100px]"
            />
            <span className="relative font-mono text-[11px] uppercase tracking-[0.24em] text-[#5cc8f5]">
              Start with the work
            </span>
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-[clamp(2.35rem,5.4vw,4.5rem)] font-medium uppercase leading-[0.99] tracking-[-0.03em] text-white">
              Tell us what needs{' '}
              <em className="text-prism [font-style:italic]">to work better</em>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              Tell us what happens today, who is involved and what you want to change. A rough outline is enough to start a useful conversation.
            </p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton
                variant="primary"
                cursorHint="BRIEF"
                onClick={() => setBriefOpen(true)}
              >
                Open project brief builder
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/45"
              >
                <Mail className="h-4 w-4 text-[#5cc8f5]" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#0097d9]"
              >
                <MessageSquare className="h-4 w-4 text-[#5cc8f5]" />
                WhatsApp
              </a>
            </div>

            <div className="relative mx-auto mt-14 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
              {OFFICES.map((office) => (
                <a
                  key={office.tag}
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-white/25 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f5]">
                      {office.tag}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-white">
                    {office.country}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {office.address}
                  </p>
                </a>
              ))}
            </div>

            <p className="relative mt-6 font-mono text-[11px] text-slate-400">
              Direct line:{' '}
              <a href={CONTACT_PHONE_HREF} className="text-white underline-offset-4 hover:underline">
                {CONTACT_PHONE}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
