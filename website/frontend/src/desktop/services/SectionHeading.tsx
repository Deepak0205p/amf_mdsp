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

const GHOST_STYLE: React.CSSProperties = {
  display: 'block',
};

export interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
  lineClassName?: string;
  ghost?: boolean;
  ghostClassName?: string;
  start?: string;
}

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
