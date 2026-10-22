'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowCircle } from './ArrowCircle';
import { useKineticCharHover, useKineticCharReveal } from './kinetic';
import styles from './contact.module.css';

interface ContactRowProps {
  label: string;
  value: string;
  /** Optional destination. Rows with a destination reveal an orange circular arrow on hover/focus. */
  href?: string;
  delay?: number;
}

/**
 * Reference's labeled row system: small uppercase label on the left,
 * large link/value on the right, thin rule between rows, and an
 * orange circular arrow that reveals on hover (and keyboard focus).
 *
 * Motion (reference values):
 *   • entrance — the row slides in: opacity 0 / y 15 → opacity 1 / y 0,
 *     duration 0.7, ease back.out(1.5).
 *   • hover — the value shifts right (x 8), the arrow circle scales in
 *     (scale 0.4 → 1, opacity 0 → 1, duration 0.45, ease back.out(2.5)),
 *     the row's rule darkens and an orange rule draws across it
 *     (scaleX 0 → 1, duration 0.55, ease power3.out).
 *   • mail rows reveal their address character by character with the
 *     reference's kinetic pop.
 */
export function ContactRow({ label, value, href, delay = 0 }: ContactRowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  const isMail = Boolean(href && href.startsWith('mailto:'));

  useKineticCharReveal(rootRef, delay + 0.25);
  useKineticCharHover(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const valueEl = valueRef.current;
    const arrowEl = arrowRef.current;
    const underlineEl = underlineRef.current;

    const isDesktop = () => window.matchMedia('(min-width: 640px)').matches;

    const startBorder = getComputedStyle(root).borderTopColor;

    // Reduced motion keeps the hover state, just without the tween.
    const dur = (seconds: number) => (reduced ? 0 : seconds);

    const ctx = gsap.context(() => {
      // A. Entrance — the row slides in (skipped for reduced motion, where
      //    the CSS keeps the row fully visible).
      if (!reduced) {
        gsap.fromTo(
          root,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay,
            ease: 'back.out(1.5)',
            overwrite: 'auto',
          },
        );
      }

      // B. Idle state of the arrow circle (it only exists on desktop).
      const resetArrow = (immediate: boolean) => {
        if (!arrowEl) return;
        if (isDesktop()) {
          gsap.to(arrowEl, {
            opacity: 0,
            scale: 0.4,
            x: -8,
            duration: immediate ? 0 : dur(0.35),
            ease: 'power2.out',
            overwrite: 'auto',
          });
        } else {
          gsap.to(arrowEl, {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: immediate ? 0 : dur(0.35),
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      };

      resetArrow(true);

      // C. Hover / focus treatment.
      const handleEnter = () => {
        if (valueEl) {
          gsap.to(valueEl, { x: 8, duration: dur(0.45), ease: 'power3.out', overwrite: 'auto' });
        }
        if (arrowEl) {
          gsap.to(arrowEl, {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: dur(0.45),
            ease: 'back.out(2.5)',
            overwrite: 'auto',
          });
        }
        if (underlineEl) {
          gsap.to(underlineEl, {
            scaleX: 1,
            duration: dur(0.55),
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }
        gsap.to(root, {
          borderTopColor: 'rgba(51, 51, 51, 0.45)',
          borderBottomColor: 'rgba(51, 51, 51, 0.45)',
          duration: dur(0.35),
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const handleLeave = () => {
        if (valueEl) {
          gsap.to(valueEl, { x: 0, duration: dur(0.45), ease: 'power3.out', overwrite: 'auto' });
        }
        resetArrow(false);
        if (underlineEl) {
          gsap.to(underlineEl, {
            scaleX: 0,
            duration: dur(0.35),
            ease: 'power2.in',
            overwrite: 'auto',
          });
        }
        gsap.to(root, {
          borderTopColor: startBorder,
          borderBottomColor: startBorder,
          duration: dur(0.35),
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      root.addEventListener('mouseenter', handleEnter);
      root.addEventListener('mouseleave', handleLeave);
      root.addEventListener('focusin', handleEnter);
      root.addEventListener('focusout', handleLeave);

      const media = window.matchMedia('(min-width: 640px)');
      const handleResize = () => resetArrow(true);
      media.addEventListener('change', handleResize);

      return () => {
        root.removeEventListener('mouseenter', handleEnter);
        root.removeEventListener('mouseleave', handleLeave);
        root.removeEventListener('focusin', handleEnter);
        root.removeEventListener('focusout', handleLeave);
        media.removeEventListener('change', handleResize);
      };
    }, root);

    return () => ctx.revert();
  }, [delay]);

  const content = (
    <>
      <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">
        {label}
      </span>
      <span
        ref={valueRef}
        className={`mt-2 block flex-1 text-lg font-medium leading-snug text-studio-charcoal transition-colors duration-300 group-hover:text-studio-orange sm:mt-0 sm:text-right sm:text-xl ${styles.rowValue}`}
      >
        {isMail
          ? value.split('').map((char, idx) => (
              <span key={idx} className={styles.emailChar} data-email-char>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))
          : value}
      </span>
      {href && (
        <span
          ref={arrowRef}
          className={`ml-auto inline-flex shrink-0 sm:ml-0 ${styles.rowArrow}`}
          aria-hidden="true"
        >
          <ArrowCircle className="h-9 w-9" />
        </span>
      )}
    </>
  );

  return (
    <div
      ref={rootRef}
      className={`border-t border-studio-charcoal/15 last:border-b ${styles.rowRoot}`}
    >
      <span ref={underlineRef} className={styles.rowUnderline} aria-hidden="true" />
      {href ? (
        <Link
          href={href}
          className="group flex flex-col rounded-lg py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-studio-orange sm:flex-row sm:items-center sm:gap-6 sm:py-6"
        >
          {content}
        </Link>
      ) : (
        <div className="flex flex-col py-5 sm:flex-row sm:items-center sm:gap-6 sm:py-6">
          {content}
        </div>
      )}
    </div>
  );
}
