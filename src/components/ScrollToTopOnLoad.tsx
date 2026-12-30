'use client';

import { useEffect } from 'react';

/**
 * Ensures full page refreshes always start at the top (y = 0)
 * instead of letting the browser restore a mid-page scroll position.
 * Preserves explicit hash jumps such as `/#integrations` or `#open-roles`.
 */
export function ScrollToTopOnLoad() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  return null;
}
