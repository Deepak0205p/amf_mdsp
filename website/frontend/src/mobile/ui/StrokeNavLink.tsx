'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from '@/common/styles/strokeNavLink.module.css';
import type { StrokeNavLinkProps } from '@/desktop/ui/StrokeNavLink';

/**
 * Simplified touch nav link for mobile — skips GSAP SVG stroke animation.
 */
export function MobileStrokeNavLink({
  href,
  children,
  className,
  active = false,
  onClick,
  'aria-current': ariaCurrent,
}: StrokeNavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={ariaCurrent}
      className={cn(styles.link, active ? styles.linkActive : '', 'active:opacity-75 transition-opacity', className)}
    >
      <span className={styles.label}>{children}</span>
    </Link>
  );
}
