'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useSceneStore } from '@/store/useSceneStore';

interface TiltGlassCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  tone?: 'dark' | 'light';
  cursorHint?: string;
  onClick?: () => void;
  onHoverChange?: (hovering: boolean) => void;
}

export function TiltGlassCard({
  children,
  className,
  accent = '#0097d9',
  tone = 'dark',
  cursorHint = 'OPEN',
  onClick,
  onHoverChange,
}: TiltGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 6;
    const ry = (px - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleEnter = () => {
    onHoverChange?.(true);
    if (onClick) setCursorLabel(cursorHint);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    setSpot((s) => ({ ...s, active: false }));
    onHoverChange?.(false);
    setCursorLabel('');
  };

  return (
    <div
      ref={ref}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={cn(
        tone === 'light'
          ? 'group relative overflow-hidden rounded-none border border-slate-900/12 bg-white/96 shadow-[0_14px_38px_-24px_rgba(10,12,16,0.2)] transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform md:bg-white/88 md:backdrop-blur-md'
          : 'glass-panel group relative overflow-hidden rounded-3xl transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform',
        onClick && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0097d9]/60',
        className
      )}
      style={{
        borderColor: spot.active
          ? tone === 'light'
            ? 'rgba(0,151,217,0.45)'
            : 'rgba(255,255,255,0.22)'
          : undefined,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, ${accent}${tone === 'light' ? '18' : '22'}, transparent 62%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
