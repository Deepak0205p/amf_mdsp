'use client';

import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';

/** Reference kinetic character shadow (hard 4-way offset). */
export const KINETIC_SHADOW =
  '0.4px 0.4px 0 currentColor, -0.4px -0.4px 0 currentColor, 0.4px -0.4px 0 currentColor, -0.4px 0.4px 0 currentColor';
export const NO_SHADOW = '0px 0px 0px rgba(0,0,0,0)';

const CHAR_SELECTOR = '[data-email-char]';

/**
 * Reference kinetic character entrance.
 *
 * Every character pops in — opacity 0 / scale 0.5 → opacity 1 / scale 1.1 +
 * a random tilt of ±6deg with the hard kinetic shadow (duration 0.45, ease
 * back.out(2), stagger 0.022) — and then settles to scale 1 / rotation 0 /
 * no shadow (duration 0.6, ease power2.out).
 */
export function useKineticCharReveal(
  rootRef: RefObject<HTMLElement | null>,
  delay = 0,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const chars = Array.from(root.querySelectorAll<HTMLElement>(CHAR_SELECTOR));
    if (!chars.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      gsap.set(chars, { opacity: 1, scale: 1, rotation: 0, textShadow: NO_SHADOW });
      return undefined;
    }

    gsap.set(chars, {
      opacity: 0,
      scale: 0.5,
      rotation: 0,
      textShadow: NO_SHADOW,
      transformOrigin: 'center center',
    });

    chars.forEach((char, idx) => {
      const randomTilt = gsap.utils.random(-6, 6);
      const charStart = delay + idx * 0.022;

      gsap.to(char, {
        opacity: 1,
        scale: 1.1,
        rotation: randomTilt,
        textShadow: KINETIC_SHADOW,
        duration: 0.45,
        delay: charStart,
        ease: 'back.out(2)',
      });

      gsap.to(char, {
        scale: 1,
        rotation: 0,
        textShadow: NO_SHADOW,
        duration: 0.6,
        delay: charStart + 0.45,
        ease: 'power2.out',
      });
    });

    return () => {
      gsap.killTweensOf(chars);
    };
  }, [rootRef, delay]);
}

/**
 * Reference kinetic hover (`.email-link` / `.footer-link`).
 *
 * Hover in — each character scales to 1.14 with a random tilt of ±7deg and
 * the bold shadow (duration 0.38, delay index × 0.035, ease back.out(1.8)),
 * then settles (duration 0.5, ease power2.out).
 * Hover out — everything returns (duration 0.35, stagger 0.018,
 * ease power2.out).
 */
export function useKineticCharHover(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const chars = Array.from(root.querySelectorAll<HTMLElement>(CHAR_SELECTOR));
    if (!chars.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const handleEnter = () => {
      chars.forEach((char, idx) => {
        const randomTilt = gsap.utils.random(-7, 7);

        gsap.to(
          char,
          {
            scale: 1.14,
            rotation: randomTilt,
            textShadow: KINETIC_SHADOW,
            duration: 0.38,
            delay: idx * 0.035,
            ease: 'back.out(1.8)',
            overwrite: 'auto',
            onComplete: () => {
              gsap.to(char, {
                scale: 1,
                rotation: 0,
                textShadow: NO_SHADOW,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
          },
        );
      });
    };

    const handleLeave = () => {
      gsap.to(chars, {
        scale: 1,
        rotation: 0,
        textShadow: NO_SHADOW,
        duration: 0.35,
        stagger: 0.018,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    root.addEventListener('mouseenter', handleEnter);
    root.addEventListener('mouseleave', handleLeave);

    return () => {
      root.removeEventListener('mouseenter', handleEnter);
      root.removeEventListener('mouseleave', handleLeave);
      gsap.killTweensOf(chars);
    };
  }, [rootRef]);
}
