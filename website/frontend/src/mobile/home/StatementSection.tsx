'use client';

import React, { useState } from 'react';
import styles from '@/common/styles/home.module.css';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Relentless Focus',
    detail: 'Tight senior teams with zero handoff bloat—direct ownership of every pixel and endpoint.',
  },
  {
    num: '02',
    title: 'Clean Architecture',
    detail: 'Bespoke, typed codebases engineered from scratch for long-term velocity.',
  },
  {
    num: '03',
    title: 'Sub-Second Speed',
    detail: 'Edge-first rendering, lean bundles, and 60fps motion tuned from line zero.',
  },
] as const;

export function StatementSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section
      aria-label="About Amber Flow"
      className="relative flex w-full flex-col bg-[#F8EEE8] px-4 py-14"
    >
      <div className="mx-auto w-full max-w-lg">
        <p className={`${styles.eyebrow} mb-3 text-[#5C524B]`}>A bit about us</p>

        <h2 className="font-nichrome text-5xl uppercase leading-[0.9] tracking-normal text-[#171717]">
          Small Team.
          <span className="block text-[#C83E00]">Sharp Code.</span>
        </h2>

        <p className="mt-4 text-[15px] leading-relaxed text-[#333333]">
          No layers of account managers, no recycled templates—just senior engineers and designers
          shipping fast digital products end to end.
        </p>

        <div className="mt-7 flex flex-col gap-2.5">
          {PRINCIPLES.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveIdx((prev) => (prev === idx ? null : idx))}
                aria-expanded={isActive}
                className={`relative w-full overflow-hidden rounded-xl border p-4 text-left transition-[background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'border-[#FF5400]/35 bg-[#FAE3E2] text-[#171717]'
                    : 'border-[#171717]/10 bg-white/80 text-[#333333]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-[#FF5400] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-y-100 opacity-100' : 'scale-y-[0.22] opacity-45'
                  }`}
                />
                <div className="flex items-center justify-between gap-2 pl-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`font-mono text-xs font-bold leading-none ${isActive ? 'text-[#C83E00]' : 'text-[#5C524B]'}`}>
                      {item.num}
                    </span>
                    <span className="font-nichrome text-xl uppercase leading-none">{item.title}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? 'rotate-45 border-[#FF5400] bg-[#FF5400] text-white'
                        : 'border-[#171717]/12 bg-[#F8EEE8] text-[#5C524B]'
                    }`}
                  >
                    +
                  </span>
                </div>
                <div
                  className={`grid pl-2 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-2 text-xs leading-relaxed text-[#4A433E]">{item.detail}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
