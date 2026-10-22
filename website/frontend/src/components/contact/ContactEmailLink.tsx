'use client';

import React, { useRef } from 'react';
import { useKineticCharHover, useKineticCharReveal } from './kinetic';
import styles from './contact.module.css';

interface ContactEmailLinkProps {
  href: string;
  /** The visible address */
  children: string;
  className?: string;
  /** Seconds before the characters start popping in. */
  delay?: number;
}

/**
 * Reference email link (`.email-link`).
 *
 * Entrance — the address reveals CHARACTER by CHARACTER: every letter pops
 * in (opacity 0 / scale 0.5 → opacity 1 / scale 1.1 + a random tilt of ±6deg
 * with the hard kinetic shadow, duration 0.45, ease back.out(2), stagger
 * 0.022) and then settles (scale 1 / rotation 0 / no shadow, duration 0.6,
 * ease power2.out).
 *
 * Hover — the reference's kinetic letter pop: each character scales to 1.14
 * with a random tilt of ±7deg and the bold shadow (duration 0.38, delay
 * index × 0.035, ease back.out(1.8)) and settles again (duration 0.5,
 * ease power2.out). On leave everything returns (duration 0.35, stagger
 * 0.018, ease power2.out).
 */
export function ContactEmailLink({
  href,
  children,
  className = '',
  delay = 0,
}: ContactEmailLinkProps) {
  const rootRef = useRef<HTMLAnchorElement>(null);

  useKineticCharReveal(rootRef, delay);
  useKineticCharHover(rootRef);

  return (
    <a ref={rootRef} href={href} className={className}>
      {children.split('').map((char, idx) => (
        <span key={idx} className={styles.emailChar} data-email-char>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </a>
  );
}
