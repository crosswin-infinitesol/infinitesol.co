'use client';

import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_CONTENT } from '@/data/homepage';
import { MagneticButton } from '@/components/MagneticButton';
import { scrollToSection } from '@/components/SmoothScrollProvider';
import { useSceneStore } from '@/store/useSceneStore';

const TICKER_WORDS = [
  'CUSTOM SOFTWARE',
  'AI AUTOMATION',
  'WEB PLATFORMS',
  'MOBILE APPS',
  'CLOUD & DEVOPS',
  'ERP SYSTEMS',
  'UX/UI CRAFT',
  'DATA ENGINEERING',
];

export function HeroSection() {
  const setBriefOpen = useSceneStore((s) => s.setBriefOpen);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 sm:pt-36"
    >
      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-16 sm:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow status pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glacier opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-glacier" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/85">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          {/* Monumental display headline (SEO H1 immediately visible in SSR) */}
          <h1 className="font-display text-[clamp(2.85rem,6.4vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.045em] text-ink">
            <span className="split-line-mask">
              <motion.span
                className="block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {HERO_CONTENT.headlineLine1}
              </motion.span>
            </span>
            <span className="split-line-mask mt-1">
              <motion.span
                className="text-prism block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                {HERO_CONTENT.headlineLine2}
              </motion.span>
            </span>
          </h1>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {HERO_CONTENT.subcopy}
          </motion.p>

          {/* Dual magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              cursorHint="START"
              onClick={() => setBriefOpen(true)}
            >
              {HERO_CONTENT.primaryCta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              variant="ghost"
              cursorHint="SCROLL"
              onClick={() => scrollToSection('capabilities')}
            >
              <Sparkles className="h-4 w-4 text-violet-soft" />
              {HERO_CONTENT.secondaryCta}
            </MagneticButton>
          </motion.div>

          {/* Quick studio anchors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
          >
            <span>16 Core Services</span>
            <span className="h-1 w-1 rounded-full bg-violet-soft/60" />
            <span>6 Industries</span>
            <span className="h-1 w-1 rounded-full bg-glacier/60" />
            <span>23 Specialist Stacks</span>
          </motion.div>
        </div>

        {/* Floating scroll cue */}
        <motion.button
          type="button"
          onClick={() => scrollToSection('approach')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
          aria-label="Scroll to explore"
          className="group absolute bottom-10 right-6 hidden cursor-pointer flex-col items-center gap-3 text-muted transition hover:text-glacier sm:flex"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative h-14 w-[1px] overflow-hidden bg-white/15">
            <motion.span
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-glacier to-transparent"
            />
          </span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
        </motion.button>
      </div>

      {/* Kinetic editorial ribbon strip */}
      <div
        aria-hidden="true"
        className="marquee-wrap relative z-10 overflow-hidden border-y border-white/[0.08] bg-[#090a16]/55 py-4 backdrop-blur-md"
      >
        <div className="marquee-track-left flex w-max items-center gap-10 whitespace-nowrap">
          {[...TICKER_WORDS, ...TICKER_WORDS].map((word, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-ink/75 sm:text-base">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-gradient-to-tr from-[#6e56ff] to-[#22f0d8]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
