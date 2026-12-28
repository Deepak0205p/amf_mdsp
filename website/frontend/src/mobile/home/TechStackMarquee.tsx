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

export function MobileTechStackMarquee() {
  return (
    <section className="bg-[#333333] text-[#F8EEE8] py-4 border-y border-[#333333]">
      <div className="px-5 mb-2.5 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
          Craft &amp; Technology Stack
        </span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto px-5 pb-1 no-scrollbar">
        {STACK_ITEMS.map((item) => (
          <span
            key={item}
            className="shrink-0 rounded-full border border-[#F8EEE8]/20 bg-[#F8EEE8]/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F8EEE8]/90"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
