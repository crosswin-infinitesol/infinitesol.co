'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import { CHAPTERS } from '@/data/homepage';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const setActiveChapter = useSceneStore((s) => s.setActiveChapter);
  const drawerOpen = useSceneStore((s) => Boolean(s.drawer) || s.briefOpen);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      const onScrollNative = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        scrollTelemetry.targetProgress = window.scrollY / max;
        scrollTelemetry.progress = window.scrollY / max;
      };
      window.addEventListener('scroll', onScrollNative, { passive: true });
      return () => window.removeEventListener('scroll', onScrollNative);
    }

    const lenis = new Lenis({
      duration: 1.22,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      scrollTelemetry.targetProgress = e.progress;
      scrollTelemetry.velocity = e.velocity;
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Chapter tracker via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const id = entry.target.getAttribute('id');
            const idx = CHAPTERS.findIndex((c) => c.id === id);
            if (idx !== -1) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });
        if (bestIdx !== -1) {
          setActiveChapter(bestIdx);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [setActiveChapter]);

  // Pause background smooth scroll when drawer/modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (drawerOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [drawerOpen]);

  return <>{children}</>;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.35 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
