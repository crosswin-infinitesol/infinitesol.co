'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useSceneStore } from '@/store/useSceneStore';

interface TiltGlassCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  cursorHint?: string;
  onClick?: () => void;
  onHoverChange?: (hovering: boolean) => void;
}

export function TiltGlassCard({
  children,
  className,
  accent = '#6e56ff',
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
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 9;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleEnter = () => {
    onHoverChange?.(true);
    if (onClick) setCursorLabel(cursorHint);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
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
        'glass-panel group relative overflow-hidden rounded-3xl transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform',
        onClick && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier/70',
        className
      )}
      style={{
        borderColor: spot.active ? `${accent}70` : undefined,
        boxShadow: spot.active
          ? `0 28px 72px -24px ${accent}45, inset 0 1px 0 rgba(255,255,255,0.14)`
          : undefined,
      }}
    >
      {/* Dynamic cursor-tracked specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${accent}2a, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
