'use client';

import React from 'react';

const clients = [
  { name: 'LUMINA AI', label: 'SERIES B' },
  { name: 'APEX MOTORS', label: 'HYPERCARS' },
  { name: 'PULSE FINTECH', label: 'ENTERPRISE' },
  { name: 'CHRONOS GENEVA', label: 'HOROLOGY' },
  { name: 'VORTEX ENERGY', label: 'CLEANTECH' },
  { name: 'STRATA CLOUD', label: 'DEVOPS' },
];

export function TrustStrip() {
  const items = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="relative bg-[#08090b] py-6 border-b border-[#24262d] overflow-hidden select-none">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 mb-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="metadata-sublabel text-[#a1a1aa] block text-center sm:text-left">
          TRUSTED BY
        </span>
      </div>

      <div
        className="flex overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div className="flex items-center shrink-0 animate-marquee gap-12">
          {items.map((client, idx) => (
            <div key={idx} className="flex items-center shrink-0 group">
              <span className="text-sm font-bold tracking-[0.15em] uppercase text-[#a1a1aa]/80 group-hover:text-[#fafafa] transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
