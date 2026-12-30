'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTelemetry } from '@/store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_PREFIX = 'infinitesol:scroll:';

function getNavType(): string {
  const entries = performance.getEntriesByType?.('navigation') as PerformanceNavigationTiming[] | undefined;
  return entries?.[0]?.type ?? 'navigate';
}

function saveScroll(path: string, y: number) {
  try {
    sessionStorage.setItem(`${STORAGE_PREFIX}${path}`, String(Math.max(0, Math.round(y))));
  } catch {
    // sessionStorage unavailable
  }
}

function readScroll(path: string): number | null {
  try {
    const raw = sessionStorage.getItem(`${STORAGE_PREFIX}${path}`);
    if (raw === null) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}

function applyScroll(y: number, refreshTriggers = false) {
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(y, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: y, left: 0, behavior: 'auto' });
  }
  const stage = document.getElementById('flight-stage');
  if (stage) {
    const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, (y - stage.offsetTop) / maxScroll));
    scrollTelemetry.flightProgress = ratio;
    scrollTelemetry.targetFlightProgress = ratio;
  }
  if (refreshTriggers) {
    ScrollTrigger.refresh();
  }
}

declare global {
  interface Window {
    __pendingPopRestore?: boolean;
    __restoreScrollY?: number | null;
    __skipPreloaderOnce?: boolean;
  }
}

/**
 * Scroll position policy:
 * - Hard refresh / reload -> always starts from the top (`y = 0`).
 * - Clicking normal forward links -> starts at the top of the new page (unless `#hash`).
 * - Browser Back / Forward (`popstate`) -> restores the exact saved scroll position
 *   for that page/section immediately (and skips the preloader on `/` return).
 */
export function ScrollToTopOnLoad() {
  const pathname = usePathname();
  const prevPathRef = useRef<string>(pathname);
  const firstMountRef = useRef<boolean>(true);

  // Global listeners: save scroll position continuously & flag Back/Forward navigations
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let saveTimer: ReturnType<typeof setTimeout> | null = null;
    let pendingPath = '';
    let pendingY = 0;

    const flushPendingSave = () => {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (pendingPath) {
        saveScroll(pendingPath, pendingY);
        pendingPath = '';
      }
    };

    const onScroll = () => {
      // Do not overwrite saved scroll during an active Back/Forward restore
      if (window.__pendingPopRestore || typeof window.__restoreScrollY === 'number') {
        return;
      }
      pendingPath = window.location.pathname;
      pendingY = window.scrollY;
      if (saveTimer) return;
      saveTimer = setTimeout(flushPendingSave, 120);
    };

    const onPointerDownOrClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href]')) {
        if (saveTimer) {
          clearTimeout(saveTimer);
          saveTimer = null;
          pendingPath = '';
        }
        saveScroll(window.location.pathname, window.scrollY);
      }
    };

    const onPageHide = () => {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
        pendingPath = '';
      }
      saveScroll(window.location.pathname, window.scrollY);
    };

    const onPopState = () => {
      // Cancel any stale scroll save timer so it never clobbers the restored position
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
        pendingPath = '';
      }
      window.__pendingPopRestore = true;
      window.__skipPreloaderOnce = true;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onPointerDownOrClick, true);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('popstate', onPopState);

    return () => {
      if (saveTimer) clearTimeout(saveTimer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onPointerDownOrClick, true);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  // Route-change & initial-load restoration logic
  useEffect(() => {
    const isFirstMount = firstMountRef.current;
    firstMountRef.current = false;

    const prevPath = prevPathRef.current;
    prevPathRef.current = pathname;

    if (window.location.hash) {
      window.__pendingPopRestore = false;
      window.__restoreScrollY = null;
      return;
    }

    const navType = isFirstMount ? getNavType() : 'navigate';
    const isPopBack =
      Boolean(window.__pendingPopRestore) || (isFirstMount && navType === 'back_forward');

    window.__pendingPopRestore = false;

    // On hard refresh, always start strictly from the top
    if (isFirstMount && navType === 'reload') {
      window.__restoreScrollY = null;
      window.__skipPreloaderOnce = false;
      saveScroll(pathname, 0);
      applyScroll(0);
      return;
    }

    // Back / Forward navigation -> restore exact saved scroll position
    if (isPopBack) {
      const saved = readScroll(pathname);
      if (saved !== null && saved > 0) {
        window.__restoreScrollY = saved;
        window.__skipPreloaderOnce = true;
        let t1: ReturnType<typeof setTimeout> | null = null;
        let t2: ReturnType<typeof setTimeout> | null = null;
        const raf = requestAnimationFrame(() => {
          applyScroll(saved, true);
          // Re-apply once more after dynamic content/sticky containers settle
          t1 = setTimeout(() => applyScroll(saved, true), 90);
          t2 = setTimeout(() => {
            applyScroll(saved, true);
            window.__restoreScrollY = null;
          }, 260);
        });
        return () => {
          cancelAnimationFrame(raf);
          if (t1) clearTimeout(t1);
          if (t2) clearTimeout(t2);
        };
      }
    }

    // Forward client-side navigation to a different page -> start cleanly at top
    if (!isFirstMount && prevPath !== pathname) {
      window.__restoreScrollY = null;
      applyScroll(0);
      return;
    }

    // Fresh initial load (no hash, not back_forward) -> start cleanly at top
    if (isFirstMount) {
      window.__restoreScrollY = null;
      applyScroll(0);
    }
  }, [pathname]);

  return null;
}
