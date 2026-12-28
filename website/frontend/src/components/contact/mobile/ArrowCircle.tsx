'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function ArrowCircleMobile({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white ${className}`}
    >
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}
