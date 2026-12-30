'use client';

import { useEffect, useRef, useState } from 'react';
import { useSceneStore } from '@/store/useSceneStore';

export function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };
    const onLeave = () => setVisible(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const expanded = Boolean(cursorLabel);

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-out"
        style={{
          width: expanded ? 78 : 34,
          height: expanded ? 78 : 34,
          opacity: visible ? 1 : 0,
          borderColor: expanded ? 'rgba(34, 240, 216, 0.7)' : 'rgba(157, 140, 255, 0.48)',
          backgroundColor: expanded ? 'rgba(110, 86, 255, 0.24)' : 'rgba(6, 6, 12, 0.08)',
          backdropFilter: expanded ? 'blur(8px)' : 'none',
        }}
      >
        {expanded && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#22f0d8] transition-opacity duration-200"
        style={{
          opacity: visible && !expanded ? 1 : 0,
          boxShadow: '0 0 12px rgba(34, 240, 216, 0.9)',
        }}
      />
    </div>
  );
}
