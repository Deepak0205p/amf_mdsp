'use client';

import React from 'react';
import type { ProcessHeroProps } from '@/desktop/process/ProcessHero';

export function ProcessHero({ eyebrow, meta, line1, line2, intro }: ProcessHeroProps) {
  return (
    <header className="w-full px-5 pt-14 pb-10 bg-[#F8EEE8]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <span className="inline-flex items-center rounded-full bg-[#333333] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
          {eyebrow}
        </span>
        {meta ? (
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#333333]/65">
            {meta}
          </span>
        ) : null}
      </div>

      <h1 className="font-nichrome uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(2.85rem,13vw,4.5rem)]">
        <span className="block text-[#C83E00]">{line1}</span>
        <span className="block text-[#333333]">{line2}</span>
      </h1>

      <div className="mt-6 pt-5 border-t border-[#171717]/[0.12]">
        <p className="font-montreal text-[15px] leading-relaxed text-[#333333]/80">
          {intro}
        </p>
      </div>
    </header>
  );
}
