'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useSceneStore } from '@/store/useSceneStore';

export function MagneticCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);
  const overlayOpen = useSceneStore((s) => Boolean(s.drawer) || s.briefOpen);
  const [visible, setVisible] = useState(false);
  const [overLight, setOverLight] = useState(false);

  // Always clear hover label on route change, Back/Forward, or modal toggle
  useEffect(() => {
    setCursorLabel('');
  }, [pathname, overlayOpen, setCursorLabel]);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;
    let isVisible = false;
    let lastLight = false;

    const checkSurface = (y: number) => {
      const dock = document.getElementById('light-dock');
      const nextLight = dock
        ? (() => {
            const r = dock.getBoundingClientRect();
            return y >= r.top && y <= r.bottom;
          })()
        : false;
      if (nextLight !== lastLight) {
        lastLight = nextLight;
        setOverLight(nextLight);
      }
    };

    const loop = () => {
      raf = 0;
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
        ringX = mouseX;
        ringY = mouseY;
      } else {
        ringX += dx * 0.14;
        ringY += dy * 0.14;
        raf = requestAnimationFrame(loop);
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
    };

    const wakeLoop = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      checkSurface(mouseY);
      wakeLoop();
    };
    const onScroll = () => checkSurface(mouseY);
    const onLeave = () => {
      isVisible = false;
      setVisible(false);
      setCursorLabel('');
    };
    const onPopOrBlur = () => {
      setCursorLabel('');
    };
    const onLinkClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href]')) {
        setCursorLabel('');
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPopOrBlur);
    window.addEventListener('blur', onPopOrBlur);
    document.addEventListener('click', onLinkClick, true);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPopOrBlur);
      window.removeEventListener('blur', onPopOrBlur);
      document.removeEventListener('click', onLinkClick, true);
      document.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      setCursorLabel('');
    };
  }, [setCursorLabel]);

  const expanded = Boolean(cursorLabel);
  const darkCursor = overLight && !overlayOpen;

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-out"
        style={{
          width: expanded ? 76 : 32,
          height: expanded ? 76 : 32,
          opacity: visible ? 1 : 0,
          borderColor: darkCursor
            ? expanded
              ? 'rgba(0, 151, 217, 0.9)'
              : 'rgba(10, 12, 16, 0.42)'
            : expanded
              ? 'rgba(242, 244, 248, 0.85)'
              : 'rgba(242, 244, 248, 0.35)',
          backgroundColor: darkCursor
            ? expanded
              ? 'rgba(10, 12, 16, 0.08)'
              : 'rgba(10, 12, 16, 0.02)'
            : expanded
              ? 'rgba(242, 244, 248, 0.12)'
              : 'transparent',
          backdropFilter: expanded ? 'blur(8px)' : 'none',
        }}
      >
        {expanded && (
          <span
            className={`font-mono text-[9px] font-semibold uppercase tracking-[0.18em] ${
              darkCursor ? 'text-[#0a0c10]' : 'text-white'
            }`}
          >
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-[opacity,background-color] duration-200 ${
          darkCursor ? 'bg-[#0a0c10]' : 'bg-white'
        }`}
        style={{
          opacity: visible && !expanded ? 1 : 0,
          boxShadow: darkCursor
            ? '0 0 8px rgba(0, 151, 217, 0.5)'
            : '0 0 10px rgba(255, 255, 255, 0.8)',
        }}
      />
    </div>
  );
}
