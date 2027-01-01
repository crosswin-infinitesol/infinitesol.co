'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageSquare, Plus } from 'lucide-react';
import { HOME_FAQS, INTEGRATIONS, OFFICES, TECH_CATEGORIES } from '@/data/homepage';
import { useSceneStore } from '@/store/useSceneStore';
import { MagneticButton } from '@/components/MagneticButton';
import { RevealLine, useRevealOnView } from '@/components/EditorialReveal';
import { assetPath, CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/utils';

const LOWER_ORBIT_NODES = [
  { left: '10%', top: '26%', size: 4, delay: '0.5s', cyan: true },
  { left: '84%', top: '18%', size: 3, delay: '1.6s', cyan: false },
  { left: '92%', top: '58%', size: 4, delay: '0.9s', cyan: true },
  { left: '16%', top: '78%', size: 3, delay: '2.1s', cyan: false },
  { left: '72%', top: '86%', size: 4, delay: '1.2s', cyan: true },
];

const SKILL_ROUTES: Record<string, string> = {
  'Next.js': '/services/hire-nextjs-developers',
  React: '/services/hire-react-developers',
  'Node.js': '/services/hire-nodejs-developers',
  Python: '/services/hire-python-developers',
  Java: '/services/hire-java-developers',
  '.NET': '/services/hire-dotnet-developers',
  Angular: '/services/hire-angular-developers',
  'Vue.js': '/services/hire-vue-developers',
  'PHP / MVC': '/services/hire-php-developers',
  'Playwright QA': '/services/hire-playwright-developers',
  'React Native': '/services/hire-react-native-developers',
  Flutter: '/services/hire-flutter-developers',
  'iOS / Swift': '/services/hire-ios-developers',
  'Android / Kotlin': '/services/hire-android-developers',
  'Xamarin Migration': '/services/hire-xamarin-developers',
  Claude: '/services/claude-codex-development',
  Gemini: '/services/hire-ai-full-stack-developers',
  'OpenAI Codex': '/services/claude-codex-development',
  PyTorch: '/services/data-science-analytics',
  'Power BI & BI': '/services/hire-bi-developers',
  Snowflake: '/services/data-science-analytics',
  AWS: '/services/hire-aws-developers',
  Azure: '/services/hire-azure-developers',
  'Google Cloud': '/services/hire-google-cloud-developers',
  'Docker & K8s': '/services/devops',
  Terraform: '/services/cloud-engineering',
  'CI/CD & APIs': '/services/hire-ci-cd-developers',
};

export function StackCTASection() {
  const [activeTab, setActiveTab] = useState(TECH_CATEGORIES[0].id);
  const { ref: stackHeaderRef, visible: stackVisible } = useRevealOnView<HTMLDivElement>();
  const { ref: toolsHeaderRef, visible: toolsVisible } = useRevealOnView<HTMLDivElement>();
  const { ref: faqHeaderRef, visible: faqVisible } = useRevealOnView<HTMLDivElement>();
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  const current =
    TECH_CATEGORIES.find((c) => c.id === activeTab) ?? TECH_CATEGORIES[0];
  const rowA = INTEGRATIONS.slice(0, 7);
  const rowB = INTEGRATIONS.slice(7);

  return (
    <section
      id="stack"
      className="relative z-10 overflow-x-clip pb-20 pt-20 text-[#0a0c10] sm:pb-28 sm:pt-24"
    >
      {/* Subtle orbital continuity layer running behind Engineering Capabilities & Closing CTA */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[32%] h-[520px] w-[920px] -translate-x-1/2 rounded-full opacity-65 blur-[115px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0,151,217,0.11) 0%, rgba(186,230,253,0.16) 42%, rgba(255,255,255,0) 74%)',
          }}
        />

        <svg
          viewBox="0 0 1200 900"
          className="absolute left-1/2 top-[48%] h-[96%] w-[108%] min-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-85"
          fill="none"
        >
          <g className="orbit-ring-mid">
            <circle
              cx="600"
              cy="450"
              r="380"
              stroke="rgba(15,23,42,0.075)"
              strokeWidth="1"
              strokeDasharray="6 12"
            />
            <circle cx="980" cy="450" r="8" fill="rgba(0,151,217,0.2)" className="sat-ping" />
            <circle cx="980" cy="450" r="3.5" fill="#0097d9" />
          </g>
          <g className="orbit-ring-slow">
            <circle
              cx="600"
              cy="450"
              r="260"
              stroke="rgba(0,151,217,0.14)"
              strokeWidth="1"
            />
            <circle cx="340" cy="450" r="3" fill="#0a0c10" />
          </g>
          <path d="M588 450 H612 M600 438 V462" stroke="rgba(15,23,42,0.1)" strokeWidth="1" />
        </svg>

        {LOWER_ORBIT_NODES.map((node, idx) => (
          <span
            key={idx}
            className={`orbit-drift absolute rounded-full ${
              node.cyan ? 'bg-[#0097d9]/50' : 'bg-slate-400/50'
            }`}
            style={{
              left: node.left,
              top: node.top,
              width: node.size,
              height: node.size,
              animationDelay: node.delay,
            }}
          />
        ))}
      </div>

      {/* Subtle hairline divider separating Delivery from Stack inside the continuous light dock */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-16 h-px w-full bg-slate-900/10" />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div ref={stackHeaderRef} className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span
                className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                  stackVisible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span
                className={`transition-all duration-500 ease-out ${
                  stackVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                Engineering Capabilities
              </span>
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,8.4vw,3.95rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2.2rem,4.6vw,3.95rem)] sm:leading-[1.02]">
              <RevealLine visible={stackVisible} delayMs={60}>
                Technology with
              </RevealLine>
              <RevealLine visible={stackVisible} delayMs={170} className="not-italic text-[#0082bd]">
                a purpose
              </RevealLine>
            </h2>
            <p
              className={`mt-4 text-[16px] leading-[1.65] text-slate-600 transition-all duration-700 ease-out delay-200 sm:text-base sm:leading-relaxed ${
                stackVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              Choose a skill to explore how it fits your project. The right stack starts with your users, existing systems and the way the software needs to operate.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Technology categories"
            className="inline-flex w-fit flex-wrap gap-1 rounded-none border border-slate-900/12 bg-white/95 p-1.5 shadow-[0_10px_28px_-20px_rgba(10,12,16,0.2)] md:bg-white/88 md:backdrop-blur-md"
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
                  className={`relative cursor-pointer rounded-none px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors sm:py-2 sm:text-[11px] ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0a0c10]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-[#0a0c10]"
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
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.035 }}
              >
                <Link
                  href={SKILL_ROUTES[skill.name] ?? '/hire-developers'}
                  onPointerEnter={() => setCursorLabel('VIEW')}
                  onPointerLeave={() => setCursorLabel('')}
                  className="group flex h-full cursor-pointer items-start gap-4 rounded-none border border-slate-900/10 bg-white/96 p-5 text-left shadow-[0_12px_32px_-22px_rgba(10,12,16,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0097d9]/50 md:bg-white/90 md:backdrop-blur-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-slate-100 p-2 transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={assetPath(skill.logo)}
                      alt={skill.name}
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-[#0a0c10] sm:text-lg">
                        {skill.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0097d9]" />
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-[1.58] text-slate-600 sm:text-xs sm:leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Enterprise Integrations — swapped cleanly into the lower light dock (full-bleed marquee) */}
      <div id="integrations" className="relative z-10 mt-24 border-t border-slate-900/10 pt-20 sm:mt-28 sm:pt-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div ref={toolsHeaderRef} className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span
                className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                  toolsVisible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span
                className={`transition-all duration-500 ease-out ${
                  toolsVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                Enterprise Integrations
              </span>
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.15rem,8vw,3.35rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(2rem,4.1vw,3.35rem)]">
              <RevealLine visible={toolsVisible} delayMs={60}>
                Work with the tools
              </RevealLine>
              <RevealLine visible={toolsVisible} delayMs={170} className="not-italic text-[#0082bd]">
                you already use
              </RevealLine>
            </h2>
            <p
              className={`mt-4 text-[16px] leading-[1.65] text-slate-600 transition-all duration-700 ease-out delay-200 sm:text-base sm:leading-relaxed ${
                toolsVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              A new workflow often needs information from an existing system. We review vendor APIs, permissions and data requirements before agreeing what a connection should do.
            </p>
          </div>
        </div>

        <div className="marquee-wrap relative z-10 mt-12 space-y-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[#f6f8fb] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#f6f8fb] to-transparent sm:w-28"
          />

          <div className="marquee-track-left flex w-max gap-4 px-4">
            {[...rowA, ...rowA, ...rowA, ...rowA].map((item, idx) => (
              <div
                key={`a-${idx}`}
                className="flex items-center gap-3.5 rounded-none border border-slate-900/10 bg-white/96 px-5 py-3.5 shadow-[0_10px_28px_-20px_rgba(10,12,16,0.22)] transition-colors hover:border-[#0097d9]/50 md:bg-white/92 md:backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center bg-slate-100 p-1.5">
                  <Image
                    src={assetPath(item.logo)}
                    alt={item.name}
                    width={26}
                    height={26}
                    className="h-6 w-6 object-contain"
                  />
                </span>
                <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#0a0c10] sm:text-sm">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          <div className="marquee-track-right flex w-max gap-4 px-4">
            {[...rowB, ...rowB, ...rowB, ...rowB].map((item, idx) => (
              <div
                key={`b-${idx}`}
                className="flex items-center gap-3.5 rounded-none border border-slate-900/10 bg-white/96 px-5 py-3.5 shadow-[0_10px_28px_-20px_rgba(10,12,16,0.22)] transition-colors hover:border-[#0097d9]/50 md:bg-white/92 md:backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center bg-slate-100 p-1.5">
                  <Image
                    src={assetPath(item.logo)}
                    alt={item.name}
                    width={26}
                    height={26}
                    className="h-6 w-6 object-contain"
                  />
                </span>
                <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#0a0c10] sm:text-sm">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
          <p className="mx-auto max-w-6xl px-6 pt-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-slate-500 sm:px-8 sm:text-[10px] sm:tracking-[0.18em]">
            Platform examples for project planning · Each integration depends on the available interface and agreed scope.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        {/* Common Questions (Visible AEO accordion synced 1:1 with homepage FAQPage JSON-LD) */}
        <div
          id="faq"
          className="mt-24 grid gap-10 border-t border-slate-900/10 pt-20 sm:mt-28 sm:pt-24 lg:grid-cols-12"
        >
          <div ref={faqHeaderRef} className="lg:col-span-5">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[11px] sm:tracking-[0.24em]">
              <span
                className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                  faqVisible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span
                className={`transition-all duration-500 ease-out ${
                  faqVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                Common questions
              </span>
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,7.2vw,2.75rem)] font-medium uppercase leading-[1.05] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(1.85rem,3.4vw,2.75rem)]">
              <RevealLine visible={faqVisible} delayMs={60}>
                Quick answers
              </RevealLine>
              <RevealLine visible={faqVisible} delayMs={170} className="not-italic text-[#0082bd]">
                before you reach out
              </RevealLine>
            </h2>
            <p
              className={`mt-4 max-w-sm text-[15.5px] leading-[1.62] text-slate-600 transition-all duration-700 ease-out delay-200 sm:text-sm sm:leading-relaxed ${
                faqVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              Clear facts on what we build, how our AI-driven engineering workflow runs, and where our teams operate.
            </p>
          </div>

          <div className="divide-y divide-slate-900/12 border-y border-slate-900/12 lg:col-span-7">
            {HOME_FAQS.map((faq, idx) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.15rem] font-medium leading-snug text-[#0a0c10] sm:text-lg">
                  <span className="flex items-baseline gap-3">
                    <span className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#007eb5] sm:text-[10px]">
                      Q.{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <Plus className="h-5 w-5 shrink-0 text-[#007eb5] transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl pl-9 text-[15px] leading-[1.62] text-slate-600 sm:text-sm sm:leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Closing CTA — sharp light architectural orbital station block right above the dark Footer */}
        <div className="mt-20 sm:mt-24">
          <div className="relative w-full overflow-hidden border border-slate-900/14 bg-white/96 shadow-[0_26px_64px_-34px_rgba(10,12,16,0.22)] md:bg-white/90 md:backdrop-blur-md">
            {/* Subtle top hairline highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0097d9]/75 to-transparent"
            />
            {/* Corner crosshair ticks echoing LusionStageHUD */}
            <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 font-mono text-[11px] font-light text-slate-400">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2.5 font-mono text-[11px] font-light text-slate-400">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[11px] font-light text-slate-400">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[11px] font-light text-slate-400">+</span>

            {/* Upper split: Editorial copy left + sharp stacked actions right */}
            <div className="relative z-10 flex flex-col justify-between gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:flex-row lg:items-end lg:px-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#007eb5] sm:text-[10px] sm:tracking-[0.26em]">
                  <span className="h-px w-8 bg-[#0097d9]" />
                  Start with the work
                </span>
                <h2 className="mt-4 font-display text-[clamp(2.1rem,7.4vw,3.15rem)] font-medium uppercase leading-[1.04] tracking-[-0.03em] text-[#0a0c10] sm:text-[clamp(1.95rem,3.6vw,3.15rem)]">
                  Tell us what needs
                  <br />
                  <span className="not-italic text-[#0082bd]">to work better</span>
                </h2>
                <p className="mt-4 max-w-xl text-[15.5px] leading-[1.62] text-slate-600 sm:text-[15px] sm:leading-relaxed">
                  Tell us what happens today, who is involved and what you want to change. A rough outline is enough to start a useful conversation.
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-2.5 lg:w-[390px]">
                <MagneticButton
                  variant="primary"
                  cursorHint="BRIEF"
                  onClick={() => setBriefOpen(true)}
                  className="w-full rounded-none border border-[#0a0c10] bg-[#0a0c10] px-5 py-4 font-mono text-[11.5px] font-bold uppercase tracking-[0.16em] text-white shadow-none hover:border-[#0097d9] hover:bg-[#0097d9] sm:py-3.5 sm:text-[10.5px]"
                >
                  Open project brief builder
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-slate-900/18 bg-slate-900/[0.02] px-4 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0a0c10] transition hover:border-[#0097d9] hover:bg-[#0097d9]/[0.08] sm:py-3 sm:text-[10px]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#007eb5]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-slate-900/18 bg-slate-900/[0.02] px-4 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0a0c10] transition hover:border-[#0097d9] hover:bg-[#0097d9]/[0.08] sm:py-3 sm:text-[10px]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#007eb5]" />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3 text-slate-500 transition group-hover:text-[#007eb5]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom hairline-divided offices bar (India: Coimbatore & Bangalore · UAE: Abu Dhabi) */}
            <div className="relative z-10 grid divide-y divide-slate-900/10 border-t border-slate-900/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {OFFICES.map((office) => (
                <div
                  key={`${office.city}-${office.phone}`}
                  className="flex flex-col justify-between px-6 py-6 sm:px-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007eb5] sm:text-[10px]">
                        {office.code} · {office.city}
                      </span>
                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${office.city} office on maps`}
                        className="text-slate-400 transition hover:text-[#007eb5]"
                      >
                        <ArrowUpRight className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" />
                      </a>
                    </div>
                    <p className="mt-2 font-display text-[1.125rem] font-semibold text-[#0a0c10] sm:text-base">
                      {office.city}, {office.country === 'India' ? 'India' : 'UAE'}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 sm:mt-1 sm:text-xs">
                      {office.address}
                    </p>
                  </div>
                  <a
                    href={office.phoneHref}
                    className="mt-3 inline-flex whitespace-nowrap font-mono text-[13px] font-medium tracking-[0.03em] text-[#0a0c10] transition hover:text-[#007eb5] sm:text-[11px]"
                  >
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
