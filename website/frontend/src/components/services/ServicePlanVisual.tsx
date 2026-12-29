'use client';

import React from 'react';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  title: string;
  steps: ProcessStepItem[];
  indexLabel: string;
}

export function ServicePlanVisual({ title, steps, indexLabel }: ServicePlanVisualProps) {
  return (
    <div className="af-plan-card rounded-2xl bg-[#171717] p-6 sm:p-7 flex flex-col justify-between border border-[#171717]/[0.12] [transform:translateZ(12px)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.45),0_20px_42px_-12px_rgba(23,23,23,0.18),0_6px_14px_-2px_rgba(23,23,23,0.08)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-white/[0.1]">
        <div className="min-w-0">
          <p className="font-montreal text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5400] m-0">
            {indexLabel} · Service Blueprint
          </p>
          <p className="font-nichrome font-bold uppercase text-lg text-[#FFFFFF] leading-tight truncate m-0 mt-0.5">
            {title}
          </p>
        </div>
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#FF5400] shrink-0 af-plan-pulse"
          aria-hidden="true"
        />
      </div>

      {/* Animated step-by-step process timeline */}
      <div className="relative pl-8 space-y-4">
        {/* Static track */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[11px] top-2 bottom-2 w-[2px] rounded-full bg-white/[0.12]"
        />
        {/* Animated orange beam sweeping top to bottom */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[11px] top-2 bottom-2 w-[2px] rounded-full origin-top af-plan-beam"
          style={{
            background:
              'linear-gradient(180deg, #FF5400 0%, #C83E00 75%, rgba(255,84,0,0) 100%)',
          }}
        />

        {steps.map((s, idx) => (
          <div
            key={s.step}
            className="relative flex items-start gap-3 af-plan-step"
            style={{ animationDelay: `${idx * 0.9}s` }}
          >
            {/* Node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-8 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] border border-white/25 font-montreal text-[10px] font-bold text-white/80 af-plan-node"
              style={{ animationDelay: `${idx * 0.9}s` }}
            >
              {s.step}
            </span>

            <div className="min-w-0">
              <p className="font-montreal text-sm font-semibold text-[#FFFFFF] leading-snug m-0">
                {s.title}
              </p>
              <p className="font-montreal text-xs text-white/60 leading-relaxed m-0 mt-0.5 line-clamp-2">
                {s.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .af-plan-card .af-plan-pulse {
          animation: af-plan-pulse 2s ease-in-out infinite;
        }
        .af-plan-card .af-plan-beam {
          animation: af-plan-beam 4.5s ease-in-out infinite;
        }
        .af-plan-card .af-plan-node {
          animation: af-plan-node 4.5s ease-in-out infinite;
        }
        .af-plan-card .af-plan-step {
          animation: af-plan-step 4.5s ease-in-out infinite;
        }
        @keyframes af-plan-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.8); }
        }
        @keyframes af-plan-beam {
          0% { transform: scaleY(0); opacity: 0.4; }
          65%, 85% { transform: scaleY(1); opacity: 1; }
          100% { transform: scaleY(1); opacity: 0; }
        }
        @keyframes af-plan-node {
          0%, 100% { border-color: rgba(255,255,255,0.22); color: rgba(255,255,255,0.7); background-color: #171717; }
          18%, 32% { border-color: #FF5400; color: #171717; background-color: #FF5400; }
        }
        @keyframes af-plan-step {
          0%, 100% { opacity: 0.68; transform: translateX(0); }
          18%, 32% { opacity: 1; transform: translateX(4px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-plan-card * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
