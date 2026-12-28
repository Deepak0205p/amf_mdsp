'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { SocialLinksProps } from '@/desktop/contact/SocialLinks';

export function SocialLinksMobile({ label = 'Elsewhere', links }: SocialLinksProps) {
  if (!links.length) return null;

  return (
    <nav aria-label={label} className="border-y border-studio-charcoal/15 py-5">
      <span className="block text-xs font-mono uppercase tracking-[0.16em] text-studio-charcoal/55">
        {label}
      </span>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((link) => {
          const inner = (
            <>
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </>
          );

          const cls =
            'flex min-h-[48px] w-full items-center justify-between rounded-xl border border-studio-charcoal/10 bg-[#FFFFFF] px-4 text-base font-medium text-studio-charcoal active:bg-studio-pink/50';

          return (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <Link href={link.href} className={cls}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
