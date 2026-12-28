'use client';

import React from 'react';
import { processData } from '@/data/process';

export function ProcessMarquee() {
  return (
    <div
      className="w-full bg-[#F0E3DA] border-y border-[#171717]/[0.12] py-3.5 overflow-x-auto no-scrollbar"
      aria-label="Process phases"
    >
      <div className="flex items-center gap-5 px-5 min-w-max snap-x snap-mandatory">
        {processData.map((step) => (
          <div
            key={step.number}
            className="snap-start inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.12] px-4 py-2 min-h-[44px]"
          >
            <span className="font-nichrome text-base text-[#C83E00] leading-none">
              {step.number}
            </span>
            <span className="font-montreal text-xs font-semibold uppercase tracking-[0.12em] text-[#333333]">
              {step.phase}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
