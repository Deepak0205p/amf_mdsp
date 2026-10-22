'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { cn } from '@/lib/utils';
import styles from './cta.module.css';

export interface MagneticCtaProps {
  /** When provided a real <Link> is rendered, otherwise a <button>. */
  href?: string;
  label: string;
  /** Extra classes (Tailwind utilities are merged on top of the base). */
  className?: string;
  /** Shows the orange circular arrow. Default: true. */
  arrow?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
}

/**
 * The reference studio's signature CTA pill (two26.studio `.cta-btn`).
 *
 * Three simultaneous hover behaviours, reproduced with the reference's
 * exact GSAP values:
 *
 *  A) ORANGE FILL WIPE — a `.cta-btn-fill-hover` circle behind the
 *     content scales 10x on enter (0.55s / power2.out) and back to 1x on
 *     leave (0.45s / power2.out).
 *  B) LOOPING ARROW BOUNCE — a paused→playing timeline rotates the
 *     arrow to -25deg (0.22s / power2.out) and springs it back with
 *     back.out(2.5) (0.4s), repeating forever with a 0.2s delay.
 *  C) MAGNETIC FOLLOW + ELASTIC RETURN — the button follows the pointer
 *     by 35% of the delta, the inner label + arrow by 15%, both at
 *     0.3s / power2.out. On leave everything springs home with
 *     elastic.out(1.1, 0.4) over 0.8s.
 *
 * The magnetic centre is the button's TRUE (untransformed) centre:
 * `rect.left - currentX + rect.width / 2`, exactly like the reference.
 *
 * All motion is skipped for `prefers-reduced-motion: reduce` and on
 * coarse pointers (touch), where hover events are unreliable.
 */
export function MagneticCta({
  href,
  label,
  className,
  arrow = true,
  onClick,
}: MagneticCtaProps) {
  const rootRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const btn = rootRef.current;
    if (!btn) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Touch devices never get a reliable "hover" — keep the pill static.
    if (prefersReducedMotion || !finePointer) return;

    const fill = fillRef.current;
    const text = labelRef.current;
    const arrowEl = arrowRef.current;

    const innerCandidates: (HTMLElement | null)[] = [text, arrowEl];
    const inner = innerCandidates.filter((el): el is HTMLElement => el !== null);

    let arrowLoop: gsap.core.Timeline | null = null;

    if (fill) {
      gsap.set(fill, { transformOrigin: 'center center' });
    }

    const handleEnter = () => {
      // A) orange fill wipe
      if (fill) {
        gsap.to(fill, {
          scale: 10,
          duration: 0.55,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      // B) looping arrow bounce
      if (arrowEl) {
        gsap.set(arrowEl, { transformOrigin: 'center center' });
        if (arrowLoop) arrowLoop.kill();

        arrowLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
        arrowLoop
          .to(arrowEl, {
            rotation: -25,
            duration: 0.22,
            ease: 'power2.out',
          })
          .to(arrowEl, {
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(2.5)',
          });
      }
    };

    const handleMove = (event: MouseEvent) => {
      // C) magnetic follow, measured from the button's TRUE centre
      const rect = btn.getBoundingClientRect();
      const currentX = Number(gsap.getProperty(btn, 'x')) || 0;
      const currentY = Number(gsap.getProperty(btn, 'y')) || 0;

      const originCenterX = rect.left - currentX + rect.width / 2;
      const originCenterY = rect.top - currentY + rect.height / 2;

      const deltaX = event.clientX - originCenterX;
      const deltaY = event.clientY - originCenterY;

      gsap.to(btn, {
        x: deltaX * 0.35,
        y: deltaY * 0.35,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      if (inner.length) {
        gsap.to(inner, {
          x: deltaX * 0.15,
          y: deltaY * 0.15,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleLeave = () => {
      if (arrowLoop) {
        arrowLoop.kill();
        arrowLoop = null;
      }

      if (arrowEl) {
        gsap.to(arrowEl, {
          rotation: 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto',
      });

      if (inner.length) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto',
        });
      }

      if (fill) {
        gsap.to(fill, {
          scale: 1,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    btn.addEventListener('mouseenter', handleEnter as EventListener);
    btn.addEventListener('mousemove', handleMove as EventListener);
    btn.addEventListener('mouseleave', handleLeave as EventListener);

    return () => {
      btn.removeEventListener('mouseenter', handleEnter as EventListener);
      btn.removeEventListener('mousemove', handleMove as EventListener);
      btn.removeEventListener('mouseleave', handleLeave as EventListener);
      if (arrowLoop) arrowLoop.kill();
      const targets: (HTMLElement | null)[] = [btn, fill, text, arrowEl];
      gsap.killTweensOf(targets.filter((el): el is HTMLElement => el !== null));
    };
  }, []);

  const content = (
    <>
      {/* A) orange fill — behind the content, clipped by the pill */}
      <span ref={fillRef} className={styles.fill} aria-hidden="true" />
      <span ref={labelRef} className={styles.label}>
        {label}
      </span>
      {arrow && (
        <span ref={arrowRef} className={styles.arrow} aria-hidden="true">
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.46439 8.53621L8.53546 1.46515M3.05538 1.28837L8.53546 1.46515L8.71223 6.94522"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </>
  );

  const classes = cn(styles.pill, 'text-[0.875rem]', className);

  if (href) {
    return (
      <Link
        ref={rootRef as React.RefObject<HTMLAnchorElement | null>}
        href={href}
        onClick={onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={rootRef as React.RefObject<HTMLButtonElement | null>}
      type="button"
      onClick={onClick}
      className={classes}
    >
      {content}
    </button>
  );
}

export default MagneticCta;
