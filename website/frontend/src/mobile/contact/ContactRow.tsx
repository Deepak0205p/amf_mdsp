'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowCircle } from '@/components/contact/ArrowCircle';
import type { ContactRowProps } from '@/desktop/contact/ContactRow';

export function ContactRowMobile({ label, value, href }: ContactRowProps) {
  const content = (
    <div className="flex min-h-[48px] w-full items-center justify-between gap-4">
      <div className="min-w-0 flex-1">
        <span className="block text-xs font-mono uppercase tracking-[0.16em] text-studio-charcoal/55">
          {label}
        </span>
        <span className="mt-1 block break-words text-base font-medium leading-snug text-studio-charcoal">
          {value}
        </span>
      </div>
      {href && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          <ArrowCircle />
        </span>
      )}
    </div>
  );

  return (
    <div className="border-t border-studio-charcoal/15 last:border-b">
      {href ? (
        <Link
          href={href}
          className="flex items-center rounded-lg py-4 active:bg-studio-pink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E00]"
        >
          {content}
        </Link>
      ) : (
        <div className="py-4">{content}</div>
      )}
    </div>
  );
}
