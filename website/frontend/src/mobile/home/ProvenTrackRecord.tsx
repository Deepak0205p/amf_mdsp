'use client';

import React from 'react';

const METRICS = [
  {
    value: '+140%',
    label: 'Conversion Increase',
    sparkline: '0,28 18,24 36,22 54,16 72,12 90,8 108,4',
  },
  {
    value: '99.4%',
    label: 'On-Time Delivery',
    sparkline: '0,10 18,9 36,8 54,8 72,6 90,5 108,5',
  },
  {
    value: '48+',
    label: 'Projects Delivered',
    sparkline: '0,30 18,26 36,21 54,17 72,13 90,9 108,4',
  },
  {
    value: '< 1s',
    label: 'Sub-Second Speed',
    sparkline: '0,22 18,18 36,14 54,11 72,9 90,7 108,6',
  },
];

export function MobileProvenTrackRecord() {
  return (
    <section className="bg-[#FFFFFF] text-[#333333] py-14 px-5 border-t border-[#171717]/[0.12]">
      <div className="space-y-6">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
            By The Numbers
          </span>
          <h2 className="font-nichrome text-4xl uppercase tracking-tight leading-[0.95]">
            Proven Track Record
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-4 flex flex-col justify-between min-h-[140px]"
            >
              <span className="font-nichrome text-4xl text-[#FF5400] tabular-nums leading-none">
                {metric.value}
              </span>
              <svg
                viewBox="0 0 112 34"
                className="w-full h-6 my-2 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <polyline
                  points={metric.sparkline}
                  stroke="#FF5400"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="font-mono text-xs uppercase tracking-[0.12em] font-bold text-[#333333] leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
