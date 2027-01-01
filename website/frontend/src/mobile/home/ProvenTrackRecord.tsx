'use client';

import React from 'react';

type ChartKind = 'lift' | 'bars' | 'growth' | 'latency';

const METRICS: Array<{ value: string; label: string; kind: ChartKind }> = [
  { value: '+140%', label: 'Conversion Increase', kind: 'lift' },
  { value: '99.4%', label: 'On-Time Delivery', kind: 'bars' },
  { value: '48+', label: 'Projects Delivered', kind: 'growth' },
  { value: '< 1s', label: 'Sub-Second Speed', kind: 'latency' },
];

function MobileMetricChart({ kind }: { kind: ChartKind }) {
  const gradId = `mobile-metric-${kind}-grad`;

  if (kind === 'bars') {
    const heights = [20, 22, 19, 22, 21, 22, 20, 22, 22, 22];
    return (
      <svg viewBox="0 0 100 28" className="w-full h-7 my-2" fill="none" aria-hidden="true">
        <line x1="0" y1="26" x2="100" y2="26" stroke="#171717" strokeOpacity="0.12" />
        {heights.map((h, i) => (
          <rect
            key={i}
            x={i * 10 + 1}
            y={26 - h}
            width="6"
            height={h}
            rx="1.5"
            fill="#FF5400"
            fillOpacity={i >= 7 ? 0.95 : 0.45 + i * 0.05}
          />
        ))}
      </svg>
    );
  }

  if (kind === 'growth') {
    const bars = [8, 12, 15, 19, 23];
    return (
      <svg viewBox="0 0 100 28" className="w-full h-7 my-2" fill="none" aria-hidden="true">
        <line x1="0" y1="26" x2="100" y2="26" stroke="#171717" strokeOpacity="0.12" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 20 + 2}
            y={26 - h}
            width="13"
            height={h}
            rx="2.5"
            fill="#FF5400"
            fillOpacity={0.3 + i * 0.16}
          />
        ))}
      </svg>
    );
  }

  if (kind === 'latency') {
    return (
      <svg viewBox="0 0 100 28" className="w-full h-7 my-2" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5400" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF5400" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="19" x2="100" y2="19" stroke="#C83E00" strokeOpacity="0.35" strokeDasharray="3 3" />
        <path d="M2 5 C24 6, 40 14, 62 19 C78 22, 88 23, 96 23 L96 27 L2 27 Z" fill={`url(#${gradId})`} />
        <path d="M2 5 C24 6, 40 14, 62 19 C78 22, 88 23, 96 23" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" />
        <circle cx="96" cy="23" r="3" fill="#FF5400" stroke="#F8EEE8" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 28" className="w-full h-7 my-2" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF5400" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FF5400" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M2 24 C22 22, 38 18, 56 14 C72 10, 84 6, 96 4 L96 27 L2 27 Z" fill={`url(#${gradId})`} />
      <path d="M2 24 C22 22, 38 18, 56 14 C72 10, 84 6, 96 4" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" />
      <circle cx="96" cy="4" r="3" fill="#FF5400" stroke="#F8EEE8" strokeWidth="1.2" />
    </svg>
  );
}

export function MobileProvenTrackRecord() {
  return (
    <section className="bg-[#FFFFFF] text-[#333333] py-14 px-5 border-t border-[#171717]/[0.12]">
      <div className="space-y-6">
        <h2 className="font-nichrome text-4xl uppercase tracking-tight leading-[0.95]">
          Proven Track Record
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#171717]/[0.1] bg-[#F8EEE8] p-4 flex flex-col justify-between min-h-[140px]"
            >
              <span className="font-nichrome text-4xl text-[#FF5400] tabular-nums leading-none">
                {metric.value}
              </span>
              <MobileMetricChart kind={metric.kind} />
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
