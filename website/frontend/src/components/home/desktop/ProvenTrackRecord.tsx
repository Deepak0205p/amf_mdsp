'use client';

import React from 'react';

const METRICS = [
  {
    value: '+140%',
    label: 'Conversion Increase',
    detail: 'Average lift after launch & speed tuning',
    sparkline: '0,28 18,24 36,22 54,16 72,12 90,8 108,4',
  },
  {
    value: '99.4%',
    label: 'On-Time Delivery',
    detail: 'Milestones shipped on the agreed date',
    sparkline: '0,10 18,9 36,8 54,8 72,6 90,5 108,5',
  },
  {
    value: '48+',
    label: 'Projects Delivered',
    detail: 'Websites, apps & AI systems in production',
    sparkline: '0,30 18,26 36,21 54,17 72,13 90,9 108,4',
  },
  {
    value: '< 1s',
    label: 'Sub-Second Speed',
    detail: 'Typical LCP on modern edge deployments',
    sparkline: '0,22 18,18 36,14 54,11 72,9 90,7 108,6',
  },
];

export function DesktopProvenTrackRecord() {
  return (
    <section className="bg-[#FFFFFF] text-[#333333] py-24 px-8 border-t border-[#171717]/[0.12]">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-end justify-between gap-8 mb-14">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              By The Numbers
            </span>
            <h2 className="font-nichrome text-6xl lg:text-7xl uppercase tracking-tight leading-[0.95]">
              Proven Track Record
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#333333]/75 leading-relaxed">
            Measured outcomes from shipped client products across SaaS, fintech, and e-commerce.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-7 flex flex-col justify-between min-h-[220px]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-nichrome text-5xl lg:text-6xl text-[#FF5400] tabular-nums leading-none">
                  {metric.value}
                </span>
                <svg
                  viewBox="0 0 112 34"
                  className="w-24 h-8 shrink-0 overflow-visible"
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
              </div>
              <div className="space-y-1.5 mt-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] font-bold text-[#333333]">
                  {metric.label}
                </p>
                <p className="text-xs text-[#333333]/70 leading-relaxed">{metric.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
