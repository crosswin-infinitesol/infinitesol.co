'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Triggers once when a section header scrolls into view.
 * Immediately reveals content already above the fold (Back-nav) or under `prefers-reduced-motion`.
 */
export function useRevealOnView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      node.getBoundingClientRect().top < window.innerHeight * 0.92
    ) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

interface RevealLineProps {
  children: React.ReactNode;
  visible: boolean;
  delayMs?: number;
  className?: string;
}

/**
 * Editorial masked baseline rise — distinct from the dark hero's `CipherText` scramble.
 * Slides crisp upright display typography upward through an invisible clip mask with
 * GPU-only `transform` (zero blur, zero reflow, 100% real SEO text in DOM).
 */
export function RevealLine({
  children,
  visible,
  delayMs = 0,
  className = '',
}: RevealLineProps) {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setSettled(true), delayMs + 860);
    return () => clearTimeout(t);
  }, [visible, delayMs]);

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <span
        className={`block transition-transform duration-[820ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          settled ? '' : 'will-change-transform'
        } ${visible ? 'translate-y-0' : 'translate-y-[108%]'} ${className}`}
        style={{ transitionDelay: `${delayMs}ms` }}
      >
        {children}
      </span>
    </span>
  );
}

interface EditorialSectionHeadingProps {
  eyebrow?: string;
  lead: React.ReactNode;
  tail?: React.ReactNode;
  className?: string;
  headingClassName?: string;
  centered?: boolean;
  /** Render the eyebrow without the leading cyan hairline rule (used on centered CTA boxes). */
  plainEyebrow?: boolean;
}

/**
 * Drop-in client section heading for Server & Client subpages inside `#light-dock`.
 * Uses the same masked baseline rise + cyan hairline draw-in as the homepage light sections,
 * keeping `CipherText` uniquely on dark hero images.
 */
export function EditorialSectionHeading({
  eyebrow,
  lead,
  tail,
  className = '',
  headingClassName = 'mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium uppercase leading-[1.06] tracking-[-0.03em] text-[#0a0c10]',
  centered = false,
  plainEyebrow = false,
}: EditorialSectionHeadingProps) {
  const { ref, visible } = useRevealOnView<HTMLDivElement>();

  return (
    <div ref={ref} className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007eb5] ${
            centered ? 'justify-center' : ''
          }`}
        >
          {!plainEyebrow && (
            <span
              className={`h-[1px] w-8 origin-left bg-[#0097d9] transition-transform duration-500 ease-out ${
                visible ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          )}
          <span
            className={`transition-all duration-500 ease-out ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            {eyebrow}
          </span>
        </span>
      )}
      <h2 className={headingClassName}>
        <RevealLine visible={visible} delayMs={60}>
          {lead}
        </RevealLine>
        {tail && (
          <RevealLine
            visible={visible}
            delayMs={170}
            className="not-italic text-[#0082bd]"
          >
            {tail}
          </RevealLine>
        )}
      </h2>
    </div>
  );
}

interface RevealItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
  /** Render as `li` inside `ul`/`ol` to keep list markup semantically valid. */
  as?: 'div' | 'li';
}

/**
 * Staggered scroll-triggered reveal wrapper for cards, checklist boxes & FAQ rows.
 * Isolated from inner card `hover:` transforms so hover stays instant at 0ms delay.
 * Immediately visible when already above the fold (Back-nav) or under `prefers-reduced-motion`.
 */
export function RevealItem({
  children,
  index = 0,
  className = '',
  as = 'div',
}: RevealItemProps) {
  const { ref, visible } = useRevealOnView<HTMLElement>(0.08);
  const delayMs = Math.min(index, 6) * 55;
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setSettled(true), delayMs + 700);
    return () => clearTimeout(t);
  }, [visible, delayMs]);

  const cls = `transition-[transform,opacity] duration-[640ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
    settled ? '' : 'will-change-transform'
  } ${
    visible
      ? 'translate-y-0 scale-100 opacity-100'
      : 'translate-y-6 scale-[0.985] opacity-0'
  } ${className}`;
  const style = { transitionDelay: settled ? '0ms' : `${delayMs}ms` };

  if (as === 'li') {
    return (
      <li ref={ref as React.RefObject<HTMLLIElement>} className={cls} style={style}>
        {children}
      </li>
    );
  }

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={cls} style={style}>
      {children}
    </div>
  );
}
