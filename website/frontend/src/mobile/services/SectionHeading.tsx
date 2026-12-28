'use client';

import React from 'react';
import type { SectionHeadingProps } from '@/desktop/services/SectionHeading';

export function SectionHeading({
  children,
  className,
  lineClassName,
}: SectionHeadingProps) {
  return (
    <span className={`relative block ${className ?? ''}`}>
      <span className={`block ${lineClassName ?? ''}`}>{children}</span>
    </span>
  );
}

export default SectionHeading;
