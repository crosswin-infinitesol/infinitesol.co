'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useSceneStore } from '@/store/useSceneStore';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'glacier';
  cursorHint?: string;
  children: React.ReactNode;
}

export function MagneticButton({
  variant = 'primary',
  cursorHint = 'GO',
  className,
  children,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const setCursorLabel = useSceneStore((s) => s.setCursorLabel);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'translate3d(0, 0, 0)';
    setCursorLabel('');
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerEnter={() => setCursorLabel(cursorHint)}
      onPointerLeave={handleLeave}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-[transform,box-shadow,border-color] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier/70',
        variant === 'primary' &&
          'bg-gradient-to-r from-[#6e56ff] via-[#5944f5] to-[#22f0d8] text-[#06060c] shadow-[0_0_38px_-10px_rgba(110,86,255,0.85)] hover:shadow-[0_0_52px_-8px_rgba(34,240,216,0.75)]',
        variant === 'glacier' &&
          'bg-[#22f0d8] text-[#06060c] shadow-[0_0_34px_-12px_rgba(34,240,216,0.85)] hover:shadow-[0_0_46px_-8px_rgba(34,240,216,0.95)]',
        variant === 'ghost' &&
          'border border-white/18 bg-white/[0.04] text-ink backdrop-blur-md hover:border-glacier/55 hover:bg-white/[0.08]',
        className
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
