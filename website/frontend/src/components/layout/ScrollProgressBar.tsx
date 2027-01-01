'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Thin GPU-accelerated scroll-progress indicator pinned to the top edge of the viewport.
 * Uses rAF + direct transform updates for 60fps with zero React re-renders,
 * and respects `prefers-reduced-motion`.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let current = 0;
    let target = 0;

    const computeTarget = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
      target = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    const tick = () => {
      if (prefersReduced) {
        current = target;
      } else {
        current += (target - current) * 0.22;
        if (Math.abs(target - current) < 0.0005) current = target;
      }
      bar.style.transform = `scaleX(${current})`;
      if (current !== target && !prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      computeTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTarget();
    current = target;
    bar.style.transform = `scaleX(${current})`;

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#C83E00] via-[#FF5400] to-[#FF8A4C] pointer-events-none will-change-transform"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
