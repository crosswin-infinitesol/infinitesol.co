'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';
import { WORLD_BEATS } from '@/data/worlds';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const drawerOpen = useSceneStore((s) => Boolean(s.drawer) || s.briefOpen);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    // On touch/mobile devices (and reduced motion), let the browser's native
    // 120Hz hardware compositor own momentum scroll without JS interception.
    if (mq.matches || isTouch) {
      let cachedMaxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      let cachedStageMax = 1;
      const syncMetrics = () => {
        cachedMaxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const stage = document.getElementById('flight-stage');
        cachedStageMax = stage ? Math.max(1, stage.offsetHeight - window.innerHeight) : 1;
      };
      const onScrollNative = () => {
        scrollTelemetry.targetProgress = window.scrollY / cachedMaxDoc;
        scrollTelemetry.progress = window.scrollY / cachedMaxDoc;
        const stage = document.getElementById('flight-stage');
        if (stage) {
          const rect = stage.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, -rect.top / cachedStageMax));
          scrollTelemetry.targetFlightProgress = ratio;
          scrollTelemetry.flightProgress = ratio;
        }
      };
      syncMetrics();
      onScrollNative();
      window.addEventListener('resize', syncMetrics, { passive: true });
      window.addEventListener('scroll', onScrollNative, { passive: true });
      return () => {
        window.removeEventListener('resize', syncMetrics);
        window.removeEventListener('scroll', onScrollNative);
      };
    }

    const lenis = new Lenis({
      duration: 1.28,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let cachedStageMax = 1;
    const syncStageMetrics = () => {
      const stage = document.getElementById('flight-stage');
      cachedStageMax = stage ? Math.max(1, stage.offsetHeight - window.innerHeight) : 1;
    };
    syncStageMetrics();
    window.addEventListener('resize', syncStageMetrics, { passive: true });

    if (!window.location.hash) {
      const restoreY = (window as unknown as { __restoreScrollY?: number | null }).__restoreScrollY;
      if (typeof restoreY === 'number' && restoreY > 0) {
        lenis.scrollTo(restoreY, { immediate: true, force: true });
        const stage = document.getElementById('flight-stage');
        if (stage) {
          const ratio = Math.min(1, Math.max(0, (restoreY - stage.offsetTop) / cachedStageMax));
          scrollTelemetry.flightProgress = ratio;
          scrollTelemetry.targetFlightProgress = ratio;
        }
        ScrollTrigger.refresh();
      } else {
        scrollTelemetry.flightProgress = 0;
        scrollTelemetry.targetFlightProgress = 0;
        scrollTelemetry.progress = 0;
        scrollTelemetry.targetProgress = 0;
        lenis.scrollTo(0, { immediate: true, force: true });
      }
    }

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      scrollTelemetry.targetProgress = e.progress;
      scrollTelemetry.velocity = e.velocity;
      const stage = document.getElementById('flight-stage');
      if (stage) {
        const rect = stage.getBoundingClientRect();
        scrollTelemetry.targetFlightProgress = Math.min(1, Math.max(0, -rect.top / cachedStageMax));
      }
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      window.removeEventListener('resize', syncStageMetrics);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (drawerOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
      return;
    }
    document.documentElement.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [drawerOpen]);

  return <>{children}</>;
}

export function linearEasing(t: number) {
  return t;
}

export function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

let activeScrollRaf = 0;

export function cancelScrollAnimation() {
  if (activeScrollRaf) {
    cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = 0;
  }
}

export function animateScrollToY(
  targetY: number,
  durationSec = 0.68,
  easing: (t: number) => number = linearEasing
) {
  cancelScrollAnimation();
  const clampedTarget = Math.max(
    0,
    Math.min(targetY, Math.max(0, document.documentElement.scrollHeight - window.innerHeight))
  );
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(clampedTarget, {
      duration: durationSec,
      lock: true,
      easing,
    });
    return;
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || durationSec <= 0) {
    window.scrollTo({ top: clampedTarget, behavior: 'auto' });
    return;
  }

  const startY = window.scrollY;
  const dist = clampedTarget - startY;
  if (Math.abs(dist) < 1) {
    window.scrollTo({ top: clampedTarget, behavior: 'auto' });
    return;
  }

  const durationMs = durationSec * 1000;
  const startAt = performance.now();

  const frame = (now: number) => {
    const progress = Math.min(1, Math.max(0, (now - startAt) / durationMs));
    const y = startY + dist * easing(progress);
    window.scrollTo({ top: y, behavior: 'auto' });
    if (progress < 1) {
      activeScrollRaf = requestAnimationFrame(frame);
    } else {
      activeScrollRaf = 0;
    }
  };
  activeScrollRaf = requestAnimationFrame(frame);
}

export function scrollToWorld(index: number) {
  const stage = document.getElementById('flight-stage');
  if (!stage) return;
  const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
  const ratio = index / Math.max(1, WORLD_BEATS.length - 1);
  const targetY = stage.offsetTop + ratio * maxScroll;
  const distChapters = Math.abs(targetY - window.scrollY) / Math.max(1, maxScroll / (WORLD_BEATS.length - 1));
  // Single-chapter jump uses linear scroll (OrbitScrollWorldHost smoothstep provides one clean S-curve);
  // multi-chapter rail jumps use easeInOutQuad so long glides feel swift and settled.
  animateScrollToY(
    targetY,
    distChapters <= 1.2 ? 0.68 : Math.min(1.1, 0.55 + distChapters * 0.12),
    distChapters <= 1.2 ? linearEasing : easeInOutQuad
  );
}

export function scrollToSection(id: string) {
  if (id === 'hero') {
    scrollToWorld(0);
    return;
  }
  const target = document.getElementById(id);
  if (!target) {
    scrollToWorld(0);
    return;
  }
  animateScrollToY(target.getBoundingClientRect().top + window.scrollY, 0.82, easeInOutQuad);
}
