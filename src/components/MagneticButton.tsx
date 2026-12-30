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
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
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
        'group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0097d9]/60',
        variant === 'primary' &&
          'bg-[#f2f4f8] text-[#0a0c10] shadow-[0_14px_34px_-12px_rgba(255,255,255,0.25)] hover:bg-[#5cc8f5]',
        variant === 'glacier' &&
          'bg-[#0097d9] text-white shadow-[0_14px_34px_-12px_rgba(0,151,217,0.5)] hover:bg-[#38bdf8]',
        variant === 'ghost' &&
          'border border-white/20 bg-white/[0.04] text-[#f2f4f8] backdrop-blur-md hover:border-white/50 hover:bg-white/[0.09]',
        className
      )}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
