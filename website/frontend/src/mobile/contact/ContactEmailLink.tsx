'use client';

import React from 'react';

interface ContactEmailLinkProps {
  href: string;
  children: string;
  className?: string;
  delay?: number;
}

export function ContactEmailLinkMobile({
  href,
  children,
  className = '',
}: ContactEmailLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[44px] items-center break-all ${className}`}
    >
      {children}
    </a>
  );
}
