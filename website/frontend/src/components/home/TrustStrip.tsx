'use client';

import React from 'react';

interface CapabilityItem {
  label: string;
}

const capabilities: CapabilityItem[] = [
  { label: 'NEXT.JS & REACT' },
  { label: 'CLEAN TYPESCRIPT' },
  { label: 'PRACTICAL AI AGENTS' },
  { label: 'MOBILE APP DEVELOPMENT' },
  { label: 'SUB-SECOND LOAD SPEEDS' },
  { label: 'INTUITIVE UI/UX DESIGN' },
  { label: 'WORKFLOW AUTOMATIONS' },
  { label: 'ON-TIME DELIVERY' },
  { label: '100% CODE OWNERSHIP' },
  { label: 'SCALABLE CLOUD ARCHITECTURE' },
];

export function TrustStrip() {
  // Repeating list to guarantee a seamless 50% translation infinite loop
  const baseItems = [...capabilities, ...capabilities];
  const items = [...baseItems, ...baseItems];

  return (
    <section className="relative bg-[#08090b] py-4 sm:py-5 border-b border-[#24262d] overflow-hidden select-none">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 mb-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-[10px] font-mono tracking-[0.15em] text-[#71717a] uppercase">
          CRAFT & TECHNOLOGY STACK
        </span>
        <span className="text-[10px] font-mono tracking-[0.15em] text-[#71717a] uppercase hidden sm:block">
          Production Grade • Creative Engineering
        </span>
      </div>

      <div
        className="flex overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="flex items-center shrink-0 animate-marquee gap-8 sm:gap-10">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0 gap-2.5 group">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-white transition-colors shrink-0"></span>
              <span className="text-[11px] sm:text-xs font-mono font-medium tracking-[0.16em] uppercase text-[#a1a1aa] group-hover:text-[#fafafa] transition-colors">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
