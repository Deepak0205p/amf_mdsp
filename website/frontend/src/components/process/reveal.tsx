'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface MaskedLineRevealOptions {
  /** Seconds per line (reference: 0.8) */
  duration?: number;
  /** Seconds between lines (reference: 0.1) */
  stagger?: number;
  /** GSAP ease (reference: back.out(1.6)) */
  ease?: string;
  /** ScrollTrigger start (reference: 'top 80%') */
  start?: string;
}

/**
 * Reference masked line reveal.
 *
 * The reference splits every big heading into lines, hides each line behind
 * an overflow mask and lifts it in:
 *
 *   from  { y: '115%', opacity: 0 }
 *   to    { y: '0%',   opacity: 1 }
 *   { duration: 0.8, stagger: 0.1, ease: 'back.out(1.6)' }
 *   ScrollTrigger { start: 'top 80%', toggleActions: 'play none none none' }
 *
 * Usage — mark a heading with `data-reveal-group` and wrap every line in a
 * mask (`.revealMaskInline`) holding a `.revealLine` element:
 *
 *   <h2 data-reveal-group>
 *     <span className={styles.revealMaskInline}>
 *       <span className={styles.revealLine} data-reveal-line>First part</span>
 *     </span>
 *   </h2>
 *
 * Every group gets its own ScrollTrigger, so each heading lifts in when it
 * reaches the viewport. `prefers-reduced-motion` skips the motion entirely
 * (the CSS keeps the copy fully visible).
 */
export function useMaskedLineReveal<T extends HTMLElement = HTMLDivElement>(
  options: MaskedLineRevealOptions = {},
) {
  const scopeRef = useRef<T | null>(null);

  const {
    duration = 0.8,
    stagger = 0.1,
    ease = 'back.out(1.6)',
    start = 'top 80%',
  } = options;

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const groups = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal-group]'));

      groups.forEach((group) => {
        const lines = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal-line]'));
        if (!lines.length) return;

        gsap.set(lines, { y: '115%', opacity: 0 });

        gsap.to(lines, {
          y: '0%',
          opacity: 1,
          duration,
          stagger,
          ease,
          scrollTrigger: {
            trigger: group,
            start,
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [duration, stagger, ease, start]);

  return scopeRef;
}
