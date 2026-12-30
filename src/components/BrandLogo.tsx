'use client';

import { assetPath, cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Renders the authentic original InfiniteSol logo (`public/assets/infinitesol_logo.png`)
 * with its exact original gray "infinite" text and cyan symbol + "sol" wordmark.
 */
export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center select-none', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath(compact ? '/assets/favicon.png' : '/assets/infinitesol_logo.png')}
        alt="InfiniteSol"
        width={compact ? 120 : 569}
        height={120}
        decoding="sync"
        loading="eager"
        fetchPriority="high"
        className={cn(
          'w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]',
          compact ? 'h-7' : 'h-6 sm:h-[30px]'
        )}
      />
    </span>
  );
}
