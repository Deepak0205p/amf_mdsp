'use client';

import React, { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ------------------------------------------------------------------ */
/* Reference motion constants (two26.studio)                          */
/*                                                                     */
/* Every value below was lifted from the live reference site's inline  */
/* scripts so the About / Services pages behave identically.           */
/* ------------------------------------------------------------------ */

export const REFERENCE = {
  /** Big section headings revealed line by line out of an overflow mask. */
  heading: { duration: 0.8, stagger: 0.1, ease: 'back.out(1.6)' },
  /** Hero headline — same values, played on a 0.75x timeline. */
  heroHeading: { duration: 0.85, stagger: 0.12, ease: 'back.out(1.4)' },
  /** Story-section heading lines. */
  storyHeading: { duration: 0.7, stagger: 0.08, ease: 'back.out(1.7)' },
  /** Story-section paragraph lines. */
  storyCopy: { duration: 0.65, stagger: 0.06, ease: 'power2.out' },
  /** Black pill tags popping in. */
  pill: { duration: 0.55, ease: 'back.out(2.5)' },
  /** Pill label sliding up from behind its own mask. */
  pillLabel: { duration: 0.5, ease: 'back.out(1.6)' },
  /** Illustration / media card bounce. */
  media: { duration: 0.85, ease: 'back.out(2.2)' },
  /** Stacked card entrance (value cards, founder cards). */
  card: { duration: 0.85, ease: 'back.out(2.2)' },
  /** Gallery tiles popping in with a bounce. */
  tile: { duration: 0.8, stagger: 0.08, ease: 'back.out(2.2)' },
  /** Magnetic dual heading — pointer follow / elastic return. */
  magnetic: { maxOffset: 4, followDuration: 0.2, followEase: 'power1.out', returnDuration: 0.6, returnEase: 'elastic.out(1.1, 0.4)' },
} as const;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Overflow-hidden line mask                                           */
/*                                                                     */
/* The reference masks a heading line with `overflow: hidden`. We add a */
/* hair of vertical slack (cancelled by negative margins) so the      */
/* condensed display face keeps its descenders.                        */
/* ------------------------------------------------------------------ */

export const MASK_STYLE: React.CSSProperties = {
  display: 'block',
  overflow: 'hidden',
  // A hair of slack for descenders, cancelled by the negative margin so the
  // layout never shifts.
  paddingBottom: '0.1em',
  marginBottom: '-0.1em',
};

export const LINE_STYLE: React.CSSProperties = {
  display: 'block',
  willChange: 'transform',
};

interface MaskedLineProps {
  children: ReactNode;
  /** Classes for the mask wrapper. */
  className?: string;
  /** Classes for the animated line inside the mask. */
  lineClassName?: string;
  style?: React.CSSProperties;
  lineStyle?: React.CSSProperties;
  /** Data attribute placed on the animated line (defaults to `data-mask-line`). */
  lineAttr?: string;
}

/**
 * A single display line inside an overflow-hidden mask — the reference's
 * `.section-heading-line-mask` / `.section-heading-line` pair.
 * The inner span carries `data-mask-line` so GSAP can find it.
 */
export function MaskedLine({
  children,
  className,
  lineClassName,
  style,
  lineStyle,
  lineAttr = 'data-mask-line',
}: MaskedLineProps) {
  const lineProps = { [lineAttr]: '' } as React.HTMLAttributes<HTMLSpanElement>;

  return (
    <span className={className} style={{ ...MASK_STYLE, ...style }}>
      <span {...lineProps} className={lineClassName} style={{ ...LINE_STYLE, ...lineStyle }}>
        {children}
      </span>
    </span>
  );
}

/**
 * MAGNETIC DUAL HEADING — the reference's `.section-heading-wrapper` effect.
 *
 * The orange layer sits directly behind the charcoal one and tracks the
 * pointer with a 1–4px directional offset, snapping back with
 * `elastic.out(1.1, 0.4)` when the pointer leaves.
 *
 * Returns a cleanup function.
 */
export function attachMagneticDualHeading(ghost: HTMLElement, zone: HTMLElement): () => void {
  if (prefersReducedMotion() || !hasFinePointer()) return () => {};

  const MAX_OFFSET = REFERENCE.magnetic.maxOffset;

  const handleMove = (event: PointerEvent) => {
    const rect = zone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const distance = Math.hypot(dx, dy);
    const maxRadius = Math.max(rect.width, rect.height) / 2 || 100;
    const intensity = Math.min(1, Math.max(0.25, distance / maxRadius));
    const angle = Math.atan2(dy, dx);

    gsap.to(ghost, {
      x: Math.cos(angle) * intensity * MAX_OFFSET,
      y: Math.sin(angle) * intensity * MAX_OFFSET,
      duration: REFERENCE.magnetic.followDuration,
      ease: REFERENCE.magnetic.followEase,
      overwrite: 'auto',
    });
  };

  const handleLeave = () => {
    gsap.to(ghost, {
      x: 0,
      y: 0,
      duration: REFERENCE.magnetic.returnDuration,
      ease: REFERENCE.magnetic.returnEase,
      overwrite: 'auto',
    });
  };

  zone.addEventListener('pointermove', handleMove, { passive: true });
  zone.addEventListener('pointerleave', handleLeave);

  return () => {
    zone.removeEventListener('pointermove', handleMove);
    zone.removeEventListener('pointerleave', handleLeave);
    gsap.killTweensOf(ghost);
    gsap.set(ghost, { x: 0, y: 0 });
  };
}

/**
 * Reads the rotation baked into an element's CSS (e.g. `.pillRot3`) so a GSAP
 * tween can hand it back instead of silently wiping it.
 */
export function readCssRotation(el: HTMLElement): number {
  const transform = window.getComputedStyle(el).transform;
  if (!transform || transform === 'none') return 0;
  try {
    const matrix = new DOMMatrixReadOnly(transform);
    return (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;
  } catch {
    return 0;
  }
}
