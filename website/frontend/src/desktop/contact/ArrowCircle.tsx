'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function ArrowCircleDesktop({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white ${className}`}
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}
