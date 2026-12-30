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
    <section id="stack" className="relative overflow-hidden py-28 sm:py-36">
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        {/* Tech Stack Explorer */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-glacier">
              <span className="h-[1px] w-8 bg-glacier" />
              07 / Engineering Capabilities
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.04em] text-ink">
              Technology with <span className="text-prism">a purpose</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Choose a skill to explore how it fits your project. The right stack starts with your users, existing systems and the way the software needs to operate.
            </p>
          </div>

          {/* Shared-element animated tabs */}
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
                    active ? 'text-[#06060c]' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `linear-gradient(120deg, ${cat.accent}, #22f0d8)`,
                      }}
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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {current.skills.map((skill, idx) => (
              <motion.button
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                onPointerEnter={() => setCursorLabel('SKILL')}
                onPointerLeave={() => setCursorLabel('')}
                onClick={() =>
                  openDrawer({
                    eyebrow: `${current.label} Expertise`,
                    title: `${skill.name} engineering`,
                    summary: `${skill.summary} Discuss the work with InfiniteSol to agree scope, architecture and delivery responsibilities.`,
                    bullets: skill.focus,
                    accent: current.accent,
                    emailSubject: `${skill.name} project enquiry`,
                  })
                }
                className="glass-panel group flex cursor-pointer items-start gap-4 rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f4f5f8] p-2 transition-transform duration-300 group-hover:scale-110">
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
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                      {skill.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-glacier" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {skill.summary}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Open Engineering Roles preview */}
        <div className="mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-violet-soft">
                <Briefcase className="h-3.5 w-3.5" />
                Careers at InfiniteSol
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                Build useful technology. Grow with us.
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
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
                className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-soft/45"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-glacier">
                    {role.area}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold leading-snug text-ink">
                    {role.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {role.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-soft transition group-hover:text-glacier">
                  Apply via email
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Monumental Closing CTA floating over the reconverged 3D Knot */}
        <div className="mt-28 flex flex-col items-center text-center sm:mt-36">
          <div className="glass-panel relative w-full overflow-hidden rounded-[2.25rem] px-6 py-16 sm:px-14 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#6e56ff]/40 via-[#3bc9f5]/25 to-[#22f0d8]/35 blur-[90px]"
            />
            <span className="relative font-mono text-[11px] uppercase tracking-[0.24em] text-glacier">
              Start with the work
            </span>
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-[clamp(2.5rem,5.8vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.045em] text-ink">
              Tell us what needs <span className="text-prism">to work better</span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
              Tell us what happens today, who is involved and what you want to change. A rough outline is enough to start a useful conversation.
            </p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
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
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-glacier/55 hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4 text-glacier" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-violet-soft/60 hover:bg-white/[0.08]"
              >
                <MessageSquare className="h-4 w-4 text-violet-soft" />
                WhatsApp
              </a>
            </div>

            {/* Dual Hub Cards */}
            <div className="relative mx-auto mt-14 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
              {OFFICES.map((office) => (
                <a
                  key={office.tag}
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-glacier/40 hover:bg-white/[0.045]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-glacier">
                      {office.tag}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition group-hover:text-glacier" />
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-ink">
                    {office.country}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {office.address}
                  </p>
                </a>
              ))}
            </div>

            <p className="relative mt-6 font-mono text-[11px] text-muted">
              Direct line:{' '}
              <a href={CONTACT_PHONE_HREF} className="text-ink underline-offset-4 hover:underline">
                {CONTACT_PHONE}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
