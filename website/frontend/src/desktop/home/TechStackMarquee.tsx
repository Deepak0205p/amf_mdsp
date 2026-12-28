'use client';

import React from 'react';

const STACK_ITEMS = [
  'NEXT.JS & REACT',
  'CLEAN TYPESCRIPT',
  'PRACTICAL AI AGENTS',
  'MOBILE APP DEVELOPMENT',
  'SUB-SECOND LOAD SPEEDS',
  'INTUITIVE UI/UX DESIGN',
  'WORKFLOW AUTOMATIONS',
  'ON-TIME DELIVERY',
  '100% CODE OWNERSHIP',
  'SCALABLE CLOUD ARCHITECTURE',
];

export function DesktopTechStackMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <section className="bg-[#333333] text-[#F8EEE8] py-5 overflow-hidden border-y border-[#333333]">
      <div className="mx-auto max-w-[1600px] px-8 mb-3 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C83E00] font-bold">
          Craft &amp; Technology Stack
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F8EEE8]/50">
          Production Grade
        </span>
      </div>
      <div className="relative flex overflow-hidden">
        <div className="flex shrink-0 items-center gap-10 whitespace-nowrap animate-[marquee_35s_linear_infinite]">
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.18em] text-[#F8EEE8]/90"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5400]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
