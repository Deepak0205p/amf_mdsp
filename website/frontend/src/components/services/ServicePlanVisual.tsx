'use client';

import React, { useEffect, useState } from 'react';
import { getExecutionSteps } from '@/data/executionRoadmap';
import { Compass, Palette, Code2, Rocket } from 'lucide-react';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  slug?: string;
  title?: string;
  steps?: ProcessStepItem[];
  indexLabel?: string;
}

const STEP_ICONS = [Compass, Palette, Code2, Rocket];
const STEP_DURATION_MS = 2500;

// 4 radial card positions in a 520x380 viewBox centered at (260, 190)
// DOM order matches visual reading order: 01 top-left, 02 top-right, 03 bottom-right, 04 bottom-left
const NODE_POSITIONS = [
  { x: 100, y: 80, className: 'top-[4%] left-0' },      // 01
  { x: 420, y: 80, className: 'top-[4%] right-0' },     // 02
  { x: 420, y: 300, className: 'bottom-[4%] right-0' }, // 03
  { x: 100, y: 300, className: 'bottom-[4%] left-0' },  // 04
];

export function ServicePlanVisual({ slug }: ServicePlanVisualProps) {
  const steps = getExecutionSteps(slug ?? '');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused, steps.length]);

  const activePos = NODE_POSITIONS[activeIdx] ?? NODE_POSITIONS[0];

  return (
    <div
      className="relative w-full max-w-[540px] h-[340px] sm:h-[380px] mx-auto select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Orbit rings & radial spoke lines */}
      <svg
        viewBox="0 0 520 380"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Soft outer orbit ring */}
        <circle
          cx="260"
          cy="190"
          r="152"
          stroke="#171717"
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />

        {/* Dotted inner orbit ring */}
        <circle
          cx="260"
          cy="190"
          r="88"
          stroke="#C83E00"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="3 8"
        />

        {/* 4 base radial spokes */}
        {NODE_POSITIONS.map((pos, idx) => (
          <line
            key={idx}
            x1="260"
            y1="190"
            x2={pos.x}
            y2={pos.y}
            stroke="#171717"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
        ))}

        {/* Active highlighted spoke */}
        <line
          x1="260"
          y1="190"
          x2={activePos.x}
          y2={activePos.y}
          stroke="#FF5400"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />

        {/* Accent orbit dots */}
        <circle cx="152" cy="82" r="4" fill="#C83E00" fillOpacity="0.7" />
        <circle cx="394" cy="118" r="5" fill="#C83E00" />
        <circle cx="368" cy="298" r="4" fill="#C83E00" fillOpacity="0.7" />
        <circle cx="126" cy="262" r="5" fill="#C83E00" />

        {/* Small vertical ticks on inner ring */}
        <line x1="260" y1="92" x2="260" y2="106" stroke="#C83E00" strokeWidth="3" strokeLinecap="round" />
        <line x1="260" y1="274" x2="260" y2="288" stroke="#C83E00" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Center hub circle "A" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <span className="absolute h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-[#C83E00]/12" />
        <span className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#C83E00] text-[#FFFFFF] shadow-[0_14px_34px_-8px_rgba(200,62,0,0.5)]">
          <span className="font-nichrome text-4xl sm:text-5xl font-bold leading-none">
            A
          </span>
        </span>
      </div>

      {/* 4 radial step cards */}
      <ol className="relative z-10 h-full w-full list-none m-0 p-0">
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[idx] ?? Rocket;
          const pos = NODE_POSITIONS[idx] ?? NODE_POSITIONS[0];
          const isActive = idx === activeIdx;

          return (
            <li
              key={step.title}
              className={`absolute w-[44%] sm:w-[196px] m-0 p-0 ${pos.className}`}
            >
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`group flex w-full flex-col items-start text-left rounded-2xl border p-3.5 sm:p-4 cursor-pointer transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EEE8] ${
                  isActive
                    ? 'border-[#FF5400]/55 bg-[#FFFFFF] scale-[1.04] shadow-[0_16px_34px_-12px_rgba(200,62,0,0.28)]'
                    : 'border-[#171717]/10 bg-[#FFFFFF]/90 hover:border-[#171717]/25 hover:bg-[#FFFFFF] shadow-[0_8px_22px_-12px_rgba(23,23,23,0.12)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#C83E00] text-[#FFFFFF]'
                        : 'bg-[#F0E3DA] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#FFFFFF]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="font-nichrome text-xs font-bold tracking-[0.12em] text-[#C83E00] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <span
                  className={`font-nichrome text-sm sm:text-base font-bold uppercase tracking-[0.02em] leading-none transition-colors duration-300 ${
                    isActive ? 'text-[#C83E00]' : 'text-[#171717]'
                  }`}
                >
                  {step.title}
                </span>

                {/* Mini visual progress bar inside card */}
                <span className="mt-2.5 block h-1 w-full overflow-hidden rounded-full bg-[#171717]/[0.08]">
                  <span
                    className={`block h-full rounded-full transition-all duration-500 ${
                      isActive ? 'w-full bg-[#FF5400]' : 'w-1/3 bg-[#171717]/20'
                    }`}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
