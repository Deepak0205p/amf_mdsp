'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { cn } from '@/lib/utils';
import styles from './strokeNavLink.module.css';

/** The reference's exact squiggle path (viewBox 0 0 75 36). */
const SQUIGGLE_PATH =
  'M0 21.5571C0 21.5571 6.56744 2.8501 15.4762 4.44988C25.7691 6.2982 5.66141 21.3471 12.5002 29.1915C22.9246 41.1486 29.3907 -7.93025 42.4603 1.12139C53.3211 8.6432 27.1823 26.7575 37.6982 34.7461C50.754 44.6641 58.0718 -7.92618 67.2619 5.59531C72.4564 13.2381 57.9637 30.3713 67.2619 30.3713C70.8333 30.3713 75 19.753 75 19.753';

const STROKE_WIDTH = 24;

export interface StrokeNavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Renders the active-page treatment (black pill, pink text). */
  active?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-current'?: 'page' | undefined;
}

/**
 * Nav link that draws the reference's squiggle stroke behind its label
 * on hover (two26.studio `.navbar-link-btn`).
 *
 * DrawSVGPlugin is not installed here (same as the reference, which
 * ships the same fallback), so the stroke is animated with the
 * `strokeDasharray` / `strokeDashoffset` technique:
 *
 *   initial  strokeDasharray = len, strokeDashoffset = len, strokeWidth = 0
 *   timeline (paused)  ->  strokeDashoffset: 0, strokeWidth: 24, 0.5s, power1.inOut
 *   enter    tl.timeScale(1).play()
 *   leave    tl.timeScale(1.4).reverse()
 */
export function StrokeNavLink({
  href,
  children,
  className,
  active = false,
  onClick,
  'aria-current': ariaCurrent,
}: StrokeNavLinkProps) {
  const rootRef = useRef<HTMLAnchorElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    if (!root || !path) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let length = 0;
    try {
      length = path.getTotalLength();
    } catch {
      length = 0;
    }
    if (!length) return;

    // Nothing is visible at rest: the dash is fully offset and the
    // stroke has no width.
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      strokeWidth: 0,
    });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power1.inOut' },
    });

    tl.to(path, {
      strokeDashoffset: 0,
      strokeWidth: STROKE_WIDTH,
      duration: 0.5,
    });

    const handleEnter = () => {
      if (prefersReducedMotion) {
        tl.progress(1);
        return;
      }
      tl.timeScale(1).play();
    };

    const handleLeave = () => {
      if (prefersReducedMotion) {
        tl.progress(0);
        return;
      }
      tl.timeScale(1.4).reverse();
    };

    root.addEventListener('mouseenter', handleEnter);
    root.addEventListener('mouseleave', handleLeave);

    return () => {
      root.removeEventListener('mouseenter', handleEnter);
      root.removeEventListener('mouseleave', handleLeave);
      tl.kill();
    };
  }, []);

  return (
    <Link
      ref={rootRef}
      href={href}
      onClick={onClick}
      aria-current={ariaCurrent}
      className={cn(styles.link, active ? styles.linkActive : '', className)}
    >
      <span className={styles.stroke} aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 75 36" fill="none">
          <path
            ref={pathRef}
            d={SQUIGGLE_PATH}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </span>
      <span className={styles.label}>{children}</span>
    </Link>
  );
}

export default StrokeNavLink;
