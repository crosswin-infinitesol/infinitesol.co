'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import { scrollTelemetry } from '@/store/useSceneStore';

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

function applyScroll(y: number) {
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
    const onScroll = () => {
      if (saveTimer) return;
      saveTimer = setTimeout(() => {
        saveTimer = null;
        saveScroll(window.location.pathname, window.scrollY);
      }, 120);
    };

    const onPointerDownOrClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href]')) {
        saveScroll(window.location.pathname, window.scrollY);
      }
    };

    const onPageHide = () => {
      saveScroll(window.location.pathname, window.scrollY);
    };

    const onPopState = () => {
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
        requestAnimationFrame(() => {
          applyScroll(saved);
          // Re-apply once more after dynamic content/sticky containers settle
          setTimeout(() => {
            applyScroll(saved);
            window.__restoreScrollY = null;
          }, 90);
        });
        return;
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
