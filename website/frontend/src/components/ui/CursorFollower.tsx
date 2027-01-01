'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CursorFollower() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' });

    const onMove = (e: MouseEvent) => {
      if (!active) setActive(true);
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button'
      );
      if (target) {
        const custom = target.getAttribute('data-cursor');
        setLabel(custom || '');
      } else {
        setLabel(null);
      }
    };

    const onLeave = () => {
      setActive(false);
      setLabel(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [active]);

  const isPill = Boolean(label && label.length > 0);
  const isInteractive = label !== null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out md:flex ${
          active ? 'opacity-100' : 'opacity-0'
        } ${
          isPill
            ? 'h-11 w-20 border border-[#FF5400] bg-[#FF5400] text-[#171717] shadow-[0_8px_24px_-6px_rgba(255,84,0,0.5)]'
            : isInteractive
              ? 'h-11 w-11 border border-[#FF5400]/75 bg-[#FF5400]/10'
              : 'h-7 w-7 border border-[#FF5400]/55 bg-transparent'
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5400] transition-opacity duration-150 md:block ${
          active && !isPill ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
