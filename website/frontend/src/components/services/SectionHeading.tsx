'use client';

import React, { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  LINE_STYLE,
  MASK_STYLE,
  REFERENCE,
  attachMagneticDualHeading,
  prefersReducedMotion,
} from '@/components/about/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* The ghost (orange) layer is not clipped horizontally — it has to be able to
   bleed past the charcoal layer when the pointer pulls it aside. */
const GHOST_STYLE: React.CSSProperties = {
  display: 'block',
};

interface SectionHeadingProps {
  children: ReactNode;
  /** Classes for the outer block. */
  className?: string;
  /** Classes for the animated line inside the mask. */
  lineClassName?: string;
  /** Render the orange layer behind the charcoal one (magnetic dual heading). */
  ghost?: boolean;
  /** Classes for the ghost layer. */
  ghostClassName?: string;
  /** ScrollTrigger start position. */
  start?: string;
}

/**
 * Reference section heading — the big display type revealed LINE BY LINE out
 * of an overflow mask (`y: '115%' → '0%'`, `opacity: 0 → 1`,
 * `{ duration: 0.8, stagger: 0.1, ease: 'back.out(1.6)' }`,
 * ScrollTrigger `top 80%`).
 *
 * With `ghost` the heading also gets the reference's MAGNETIC DUAL HEADING:
 * an orange copy sits directly behind the charcoal one and follows the
 * pointer with a 1–4px offset, springing back with `elastic.out(1.1, 0.4)`.
 * The effect is skipped on touch devices and for reduced motion.
 */
export function SectionHeading({
  children,
  className,
  lineClassName,
  ghost = false,
  ghostClassName,
  start = 'top 80%',
}: SectionHeadingProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ghostEl = ghostRef.current;
    if (!root) return;

    if (prefersReducedMotion()) return;

    let detachMagnetic: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-mask-line]'));
      if (!lines.length) return;

      gsap.set(lines, { y: '115%', opacity: 0 });
      if (ghostEl) gsap.set(ghostEl, { opacity: 0 });

      const scrollTrigger = () => ({
        trigger: root,
        start,
        toggleActions: 'play none none none' as const,
        invalidateOnRefresh: true,
      });

      gsap.to(lines, {
        y: '0%',
        opacity: 1,
        duration: REFERENCE.heading.duration,
        stagger: REFERENCE.heading.stagger,
        ease: REFERENCE.heading.ease,
        scrollTrigger: scrollTrigger(),
      });

      if (ghostEl) {
        gsap.to(ghostEl, {
          opacity: 1,
          duration: REFERENCE.heading.duration,
          stagger: REFERENCE.heading.stagger,
          ease: REFERENCE.heading.ease,
          scrollTrigger: scrollTrigger(),
        });
      }
    }, root);

    if (ghost && ghostEl) {
      detachMagnetic = attachMagneticDualHeading(ghostEl, root);
    }

    return () => {
      detachMagnetic?.();
      ctx.revert();
    };
  }, [start, ghost]);

  return (
    <span ref={rootRef} className={`relative block ${className ?? ''}`}>
      <span className="relative z-[2] block" style={MASK_STYLE}>
        <span data-mask-line className={`block ${lineClassName ?? ''}`} style={LINE_STYLE}>
          {children}
        </span>
      </span>

      {ghost && (
        <span
          ref={ghostRef}
          aria-hidden="true"
          className={`absolute left-0 top-0 z-[1] block w-full pointer-events-none ${
            ghostClassName ?? ''
          }`}
          style={GHOST_STYLE}
        >
          <span className="block" style={LINE_STYLE}>
            {children}
          </span>
        </span>
      )}
    </span>
  );
}

export default SectionHeading;
