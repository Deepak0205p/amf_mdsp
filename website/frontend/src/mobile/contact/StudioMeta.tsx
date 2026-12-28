'use client';

import React from 'react';
import { ArrowCircle } from '@/components/contact/ArrowCircle';
import type { StudioMetaProps } from '@/desktop/contact/StudioMeta';

export function StudioMetaMobile({ blocks }: StudioMetaProps) {
  if (!blocks.length) return null;

  return (
    <section
      aria-label="Studio details"
      className="mt-12 border-t border-studio-charcoal/15"
    >
      <dl className="flex flex-col">
        {blocks.map((block) => {
          const body = (
            <div className="flex min-h-[48px] items-center justify-between gap-4 py-4">
              <div className="min-w-0 flex-1">
                <dt className="text-xs font-mono uppercase tracking-[0.16em] text-studio-charcoal/55">
                  {block.label}
                </dt>
                <dd className="mt-1 text-base font-medium leading-snug text-studio-charcoal">
                  {block.value}
                </dd>
                {block.note && (
                  <p className="mt-1 text-xs text-studio-charcoal/55">{block.note}</p>
                )}
              </div>
              {block.href && (
                <span className="inline-flex shrink-0" aria-hidden="true">
                  <ArrowCircle />
                </span>
              )}
            </div>
          );

          return (
            <div key={block.label} className="border-b border-studio-charcoal/15">
              {block.href ? (
                <a
                  href={block.href}
                  className="block active:bg-studio-pink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E00]"
                >
                  {body}
                </a>
              ) : (
                body
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
