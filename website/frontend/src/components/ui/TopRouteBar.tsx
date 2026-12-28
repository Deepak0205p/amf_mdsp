'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * TIER 2 — Instant, Non-Blocking Top Route Bar (<= 250ms).
 *
 * - Runs on subsequent visits, reloads, direct subpage loads, and App Router
 *   route transitions without ever blocking scrolling, clicking, or text paint.
 * - Uses GPU-only scaleX + opacity.
 * - Skipped entirely when `prefers-reduced-motion: reduce` is active.
 */
export function TopRouteBar() {
  const pathname = usePathname();
  const [runId, setRunId] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // On initial `/` load before intro completes, let Tier 1 Preloader own the sweep
    if (pathname === '/') {
      try {
        if (window.sessionStorage.getItem('af_intro_done') !== '1') {
          return;
        }
      } catch {
        // Proceed with subtle Tier 2 bar if sessionStorage is blocked
      }
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRunId((n) => n + 1);
    setVisible(true);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 250);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[9998] h-[2px] overflow-hidden bg-transparent"
    >
      <motion.div
        key={runId}
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
        style={{ transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#FF5400] to-[#C83E00] will-change-transform"
      />
    </div>
  );
}
