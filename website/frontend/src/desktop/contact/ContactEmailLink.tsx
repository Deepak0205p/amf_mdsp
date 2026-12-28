'use client';

import React, { useRef } from 'react';
import { useKineticCharHover, useKineticCharReveal } from '@/components/contact/kinetic';
import styles from '@/common/styles/contact.module.css';

interface ContactEmailLinkProps {
  href: string;
  children: string;
  className?: string;
  delay?: number;
}

export function ContactEmailLinkDesktop({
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
