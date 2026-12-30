'use client';

import { useEffect, useRef, useState } from 'react';

// Width-balanced uppercase glyph pool so proportional fonts stay visually steady while decoding
const GLYPHS = 'ABCDEFGHJKLNPRSTUVXYZ0123456789/+';

interface CipherTextProps {
  text: string;
  active: boolean;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Encryption / Cipher-Decode text reveal:
 * - Renders real semantic text in SSR HTML for 100% SEO & accessibility.
 * - Uses an invisible layout-locked spacer holding the exact final `text` box so
 *   proportional fonts (Space Grotesk) never jump widths or re-wrap lines while decoding.
 * - Respects `prefers-reduced-motion`.
 */
export function CipherText({
  text,
  active,
  delayMs = 0,
  durationMs = 720,
  className,
}: CipherTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);

    if (!active) {
      setDisplay(text);
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(text);
      return;
    }

    const startDecode = () => {
      const start = performance.now();
      const chars = Array.from(text);

      const frame = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const resolvedCount = Math.floor(Math.pow(progress, 0.85) * chars.length);

        let out = '';
        for (let i = 0; i < chars.length; i++) {
          const ch = chars[i];
          if (
            ch === ' ' ||
            ch === '·' ||
            ch === '—' ||
            ch === '↔' ||
            ch === '&' ||
            ch === ',' ||
            ch === '.'
          ) {
            out += ch;
          } else if (i < resolvedCount) {
            out += ch;
          } else if (i < resolvedCount + 6) {
            out += GLYPHS[Math.floor((elapsed * 0.04 + i * 7) % GLYPHS.length)];
          } else {
            out += GLYPHS[(Math.floor(elapsed * 0.025) + i * 13) % GLYPHS.length];
          }
        }

        setDisplay(out);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          setDisplay(text);
        }
      };

      rafRef.current = requestAnimationFrame(frame);
    };

    if (delayMs > 0) {
      const initialEncrypted = Array.from(text)
        .map((ch, i) =>
          ch === ' ' ||
          ch === '·' ||
          ch === '—' ||
          ch === '↔' ||
          ch === '&' ||
          ch === ',' ||
          ch === '.'
            ? ch
            : GLYPHS[(i * 7 + 3) % GLYPHS.length]
        )
        .join('');
      setDisplay(initialEncrypted);
      timerRef.current = setTimeout(startDecode, delayMs);
    } else {
      startDecode();
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, delayMs, durationMs, text]);

  return (
    <span
      className={`relative align-top ${className?.includes('block') ? '' : 'inline-block'} ${className ?? ''}`}
      aria-label={text}
    >
      {/* Invisible spacer locks exact final width & line height — zero reflow/flicker */}
      <span aria-hidden="true" className="invisible block select-none whitespace-pre-wrap">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block overflow-hidden whitespace-pre-wrap"
      >
        {display}
      </span>
    </span>
  );
}
