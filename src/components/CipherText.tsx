'use client';

import { useEffect, useRef, useState } from 'react';

// Clean, width-balanced uppercase glyphs (no slash/symbol strobe glitches in proportional fonts)
const GLYPHS = 'ABCDEFGHJKLNPRSTUVXYZ0123456789';
const PUNCTUATION = new Set([' ', '·', '—', '↔', '&', ',', '.']);
const TICK_MS = 52; // ~19fps filmic terminal cadence — eliminates 60–120Hz strobe flicker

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
 *   proportional fonts never jump widths or re-wrap lines while decoding.
 * - Throttles scramble updates (~19fps) and animates only a tight 3-character
 *   leading frontier so headlines read crisply without strobe flicker.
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

    const chars = Array.from(text);

    const startDecode = () => {
      let start: number | null = null;
      let lastTick = -TICK_MS;
      let tickStep = 0;

      const frame = (now: number) => {
        if (start === null) start = now;
        const elapsed = Math.max(0, now - start);
        const progress = Math.min(1, elapsed / durationMs);

        if (progress >= 1) {
          setDisplay(text);
          return;
        }

        if (elapsed - lastTick >= TICK_MS) {
          lastTick = elapsed;
          tickStep += 1;
          const resolvedCount = Math.floor(Math.pow(progress, 0.88) * chars.length);

          let out = '';
          for (let i = 0; i < chars.length; i++) {
            const ch = chars[i];
            if (PUNCTUATION.has(ch) || i < resolvedCount) {
              out += ch;
            } else if (i < resolvedCount + 3) {
              // Only the 3-character decoding frontier cycles softly
              out += GLYPHS[(tickStep * 5 + i * 7) % GLYPHS.length];
            } else {
              // Ahead of frontier stays calm & steady (no full-line strobe flashing)
              out += GLYPHS[(i * 7 + 3) % GLYPHS.length];
            }
          }

          setDisplay(out);
        }

        rafRef.current = requestAnimationFrame(frame);
      };

      rafRef.current = requestAnimationFrame(frame);
    };

    const initialEncrypted = chars
      .map((ch, i) => (PUNCTUATION.has(ch) ? ch : GLYPHS[(i * 7 + 3) % GLYPHS.length]))
      .join('');
    setDisplay(initialEncrypted);

    if (delayMs > 0) {
      timerRef.current = setTimeout(startDecode, delayMs);
    } else {
      startDecode();
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, delayMs, durationMs, text]);

  // Automatically tint the "SOL" portion of any "INFINITESOL" match in exact logo cyan (#0097d9)
  const renderHighlighted = (value: string) => {
    const match = /infinitesol/i.exec(text);
    if (!match) return value;
    const solStart = match.index + 8;
    const solEnd = solStart + 3;
    return (
      <>
        {value.slice(0, solStart)}
        <span className="text-[#0097d9]">{value.slice(solStart, solEnd)}</span>
        {value.slice(solEnd)}
      </>
    );
  };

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
        {renderHighlighted(display)}
      </span>
    </span>
  );
}
