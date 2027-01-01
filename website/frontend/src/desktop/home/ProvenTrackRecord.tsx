'use client';

import React, { useEffect, useRef, useState } from 'react';

type ChartKind = 'lift' | 'bars' | 'growth' | 'latency';

interface MetricItem {
  value: string;
  label: string;
  detail: string;
  tag: string;
  kind: ChartKind;
}

const METRICS: MetricItem[] = [
  {
    value: '+140%',
    label: 'Conversion Increase',
    detail: 'Average lift after launch & speed tuning',
    tag: 'Post-Launch',
    kind: 'lift',
  },
  {
    value: '99.4%',
    label: 'On-Time Delivery',
    detail: 'Milestones shipped on the agreed date',
    tag: 'Last 12 Sprints',
    kind: 'bars',
  },
  {
    value: '48+',
    label: 'Projects Delivered',
    detail: 'Websites, apps & AI systems in production',
    tag: 'In Production',
    kind: 'growth',
  },
  {
    value: '< 1s',
    label: 'Sub-Second Speed',
    detail: 'Typical LCP on modern edge deployments',
    tag: 'Edge LCP',
    kind: 'latency',
  },
];

function MetricChart({ kind, idPrefix }: { kind: ChartKind; idPrefix: string }) {
  const gradId = `${idPrefix}-${kind}-grad`;

  if (kind === 'bars') {
    const heights = [26, 28, 25, 28, 27, 28, 26, 28, 28, 27, 28, 28];
    return (
      <svg viewBox="0 0 120 40" className="h-10 w-28 shrink-0" fill="none" aria-hidden="true">
        <line x1="0" y1="8" x2="120" y2="8" stroke="#171717" strokeOpacity="0.12" strokeDasharray="2 2" />
        <line x1="0" y1="36" x2="120" y2="36" stroke="#171717" strokeOpacity="0.12" />
        {heights.map((h, i) => (
          <rect
            key={i}
            x={i * 10 + 1}
            y={36 - h}
            width="6"
            height={h}
            rx="2"
            fill={i >= heights.length - 3 ? '#FF5400' : '#FF5400'}
            fillOpacity={i >= heights.length - 3 ? 0.95 : 0.45 + i * 0.04}
          />
        ))}
      </svg>
    );
  }

  if (kind === 'growth') {
    const bars = [10, 14, 18, 22, 27, 32];
    return (
      <svg viewBox="0 0 120 40" className="h-10 w-28 shrink-0" fill="none" aria-hidden="true">
        <line x1="0" y1="18" x2="120" y2="18" stroke="#171717" strokeOpacity="0.08" strokeDasharray="2 2" />
        <line x1="0" y1="36" x2="120" y2="36" stroke="#171717" strokeOpacity="0.12" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 20 + 2}
            y={36 - h}
            width="13"
            height={h}
            rx="3"
            fill="#FF5400"
            fillOpacity={0.28 + i * 0.13}
          />
        ))}
      </svg>
    );
  }

  if (kind === 'latency') {
    return (
      <svg viewBox="0 0 120 40" className="h-10 w-28 shrink-0" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5400" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF5400" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="27" x2="120" y2="27" stroke="#C83E00" strokeOpacity="0.35" strokeDasharray="3 3" />
        <path
          d="M2 8 C28 9, 44 20, 68 26 C86 30, 102 31, 114 31 L114 38 L2 38 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M2 8 C28 9, 44 20, 68 26 C86 30, 102 31, 114 31"
          stroke="#FF5400"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="114" cy="31" r="3.5" fill="#FF5400" stroke="#F8EEE8" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 40" className="h-10 w-28 shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF5400" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FF5400" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1="14" x2="120" y2="14" stroke="#171717" strokeOpacity="0.08" strokeDasharray="2 2" />
      <line x1="0" y1="26" x2="120" y2="26" stroke="#171717" strokeOpacity="0.08" strokeDasharray="2 2" />
      <path
        d="M2 33 C24 31, 42 26, 62 20 C82 14, 98 9, 114 6 L114 38 L2 38 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M2 33 C24 31, 42 26, 62 20 C82 14, 98 9, 114 6"
        stroke="#FF5400"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="114" cy="6" r="3.5" fill="#FF5400" stroke="#F8EEE8" strokeWidth="1.5" />
    </svg>
  );
}

export function DesktopProvenTrackRecord() {
  const rootRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      className="bg-[#FFFFFF] text-[#333333] py-16 px-8 border-t border-[#171717]/[0.12]"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10">
          <h2 className="font-nichrome text-6xl lg:text-7xl uppercase tracking-tight leading-[0.95]">
            Proven Track Record
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              style={{
                transitionDelay: visible ? `${idx * 75}ms` : '0ms',
              }}
              className={`group rounded-2xl border border-[#171717]/[0.1] bg-[#F8EEE8] p-7 flex flex-col justify-between min-h-[220px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF5400]/45 hover:shadow-[0_14px_32px_-16px_rgba(200,62,0,0.18)] ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-nichrome text-5xl lg:text-6xl text-[#FF5400] tabular-nums leading-none">
                    {metric.value}
                  </span>
                  <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C524B]">
                    {metric.tag}
                  </span>
                </div>
                <MetricChart kind={metric.kind} idPrefix="desktop-metric" />
              </div>
              <div className="space-y-1.5 mt-7 border-t border-[#171717]/[0.08] pt-4">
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
