'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Orange circular arrow — the reference studio's signature accent
 * (orange circular arrow buttons next to links and pill CTAs).
 * Purely decorative; hidden from assistive tech.
 */
export function ArrowCircle({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white ${className}`}
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}
