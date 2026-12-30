'use client';

import { cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Uses the authentic InfiniteSol infinity-knot mark (`public/assets/favicon.png`)
 * via CSS mask so it seamlessly takes on the refreshed iridescent violet→glacier palette
 * on dark obsidian backgrounds while preserving 100% of the real brand geometry.
 */
export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        aria-hidden="true"
        className="relative inline-block h-7 w-7 shrink-0 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-105"
      >
        <span
          className="absolute inset-0 bg-gradient-to-tr from-[#6E56FF] via-[#3BC9F5] to-[#22F0D8]"
          style={{
            WebkitMaskImage: "url('/assets/favicon.png')",
            maskImage: "url('/assets/favicon.png')",
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
          }}
        />
        <span
          className="absolute inset-0 blur-[6px] opacity-55 bg-gradient-to-tr from-[#6E56FF] to-[#22F0D8]"
          style={{
            WebkitMaskImage: "url('/assets/favicon.png')",
            maskImage: "url('/assets/favicon.png')",
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
          }}
        />
      </span>
      {!compact && (
        <span className="font-display text-[1.22rem] font-bold tracking-[-0.04em] leading-none">
          <span className="text-[#F4F5F8]">infinite</span>
          <span className="bg-gradient-to-r from-[#8E7AFF] to-[#22F0D8] bg-clip-text text-transparent">
            sol
          </span>
        </span>
      )}
    </span>
  );
}
