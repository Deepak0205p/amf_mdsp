'use client';

import { useEffect, useState } from 'react';

/**
 * Returns true when viewport matches mobile (< 768px / Tailwind md breakpoint).
 * Defaults to `false` on SSR and initial hydration pass so only ONE DOM tree
 * (desktop or mobile) is ever mounted — eliminating duplicate headers, h1s,
 * sections, and form inputs.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}
