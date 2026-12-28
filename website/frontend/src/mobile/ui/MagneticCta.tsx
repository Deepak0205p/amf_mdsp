'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from '@/common/styles/cta.module.css';
import type { MagneticCtaProps } from '@/desktop/ui/MagneticCta';

/**
 * Lightweight static touch CTA for mobile — no GSAP listeners or magnetic hover.
 */
export function MobileMagneticCta({
  href,
  label,
  className,
  arrow = true,
  onClick,
}: MagneticCtaProps) {
  const content = (
    <>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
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

  const classes = cn(styles.pill, 'text-[0.875rem] active:scale-[0.97] transition-transform', className);

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
