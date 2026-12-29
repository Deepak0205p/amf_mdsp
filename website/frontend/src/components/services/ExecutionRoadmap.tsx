'use client';

import React, { useEffect, useState } from 'react';
import { Search, Layers, Code2, ShieldCheck, Rocket } from 'lucide-react';

export interface ExecutionStep {
  step: string;
  title: string;
  description: string;
}

interface ExecutionRoadmapProps {
  steps: ExecutionStep[];
}

const STEP_ICONS = [Search, Layers, Code2, ShieldCheck, Rocket];

const CYCLE_MS = 10000;
const DRAW_END = 0.72;
const HOLD_END = 0.92;

// S-curve SVG path in viewBox 0 0 1000 320
// Row 1 (y = 70):  01 (166, 70) -> 02 (500, 70) -> 03 (833, 70)
// Right U-turn:    833,70 curving cleanly around to 833,250
// Row 2 (y = 250): 04 (833, 250) -> 05 (500, 250)
const S_CURVE_PATH =
  'M 166 70 L 833 70 C 945 70, 945 250, 833 250 L 500 250';

// Cumulative path progress thresholds (0..1) where each node sits along S_CURVE_PATH
// Total length ~= 667 (row1) + 283 (U-turn) + 333 (row2) = 1283
const NODE_THRESHOLDS = [0.0, 0.26, 0.52, 0.74, 1.0];

export function ExecutionRoadmap({ steps }: ExecutionRoadmapProps) {
  const [activeCount, setActiveCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setActiveCount(steps.length);
      setProgress(1);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = ((now - start) % CYCLE_MS) / CYCLE_MS;
      if (t <= DRAW_END) {
        const p = t / DRAW_END;
        setProgress(p);
        let count = 0;
        for (let i = 0; i < Math.min(steps.length, NODE_THRESHOLDS.length); i++) {
          if (p >= NODE_THRESHOLDS[i]) count = i + 1;
        }
        setActiveCount(count);
      } else if (t <= HOLD_END) {
        setProgress(1);
        setActiveCount(steps.length);
      } else {
        setProgress(0);
        setActiveCount(0);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [steps.length]);

  const row1 = steps.slice(0, 3);
  const step4 = steps[3];
  const step5 = steps[4];
  const dashOffset = reducedMotion ? 0 : 100 - progress * 100;

  return (
    <div className="w-full">
      {/* ============ DESKTOP / TABLET S-CURVE ROADMAP ============ */}
      <div className="hidden md:block relative w-full">
        {/* Background S-curve SVG aligned to the 3x2 node centers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[320px] w-full"
        >
          <svg
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            {/* Muted dashed base track */}
            <path
              d={S_CURVE_PATH}
              stroke="#171717"
              strokeOpacity="0.14"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            {/* Animated forward-drawing orange S-curve */}
            <path
              d={S_CURVE_PATH}
              pathLength={100}
              stroke="#FF5400"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="100"
              strokeDashoffset={dashOffset}
              style={{
                transition: progress === 0 ? 'none' : undefined,
              }}
            />
          </svg>
        </div>

        {/* Row 1: 01 -> 02 -> 03 */}
        <ol className="relative z-10 grid grid-cols-3 gap-6 list-none m-0 p-0">
          {row1.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Rocket;
            const isActive = idx < activeCount;
            const isCurrent = idx === activeCount - 1 && progress < 1 && !reducedMotion;
            return (
              <li
                key={item.step}
                className="flex flex-col items-center text-center px-3 pt-10"
              >
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? 'border-[#FF5400] bg-[#FFFFFF] text-[#C83E00] shadow-[0_8px_24px_-6px_rgba(255,84,0,0.35)]'
                      : 'border-[#171717]/15 bg-[#F8EEE8] text-[#5C524B]'
                  } ${isCurrent ? 'scale-110' : 'scale-100'}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span className="font-nichrome mt-3 text-xs tracking-[0.14em] text-[#C83E00] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-nichrome font-bold uppercase text-lg lg:text-xl leading-tight text-[#171717] mt-1 mb-1.5 m-0">
                  {item.title}
                </h3>
                <p className="font-montreal text-[13px] text-[#5C524B] leading-relaxed max-w-[260px] m-0">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>

        {/* Row 2: 05 <- 04 (under columns 2 & 3 to form the S-shape) */}
        <ol
          start={4}
          className="relative z-10 grid grid-cols-3 gap-6 list-none m-0 p-0 mt-10"
        >
          <li className="hidden md:block" aria-hidden="true" />
          {[step5, step4].map((item, renderIdx) => {
            if (!item) return null;
            const logicalIdx = renderIdx === 0 ? 4 : 3;
            const Icon = STEP_ICONS[logicalIdx] ?? Rocket;
            const isActive = logicalIdx < activeCount;
            const isCurrent =
              logicalIdx === activeCount - 1 && progress < 1 && !reducedMotion;
            return (
              <li
                key={item.step}
                className="flex flex-col items-center text-center px-3 pt-4"
              >
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? 'border-[#FF5400] bg-[#FFFFFF] text-[#C83E00] shadow-[0_8px_24px_-6px_rgba(255,84,0,0.35)]'
                      : 'border-[#171717]/15 bg-[#F8EEE8] text-[#5C524B]'
                  } ${isCurrent ? 'scale-110' : 'scale-100'}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span className="font-nichrome mt-3 text-xs tracking-[0.14em] text-[#C83E00] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-nichrome font-bold uppercase text-lg lg:text-xl leading-tight text-[#171717] mt-1 mb-1.5 m-0">
                  {item.title}
                </h3>
                <p className="font-montreal text-[13px] text-[#5C524B] leading-relaxed max-w-[260px] m-0">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ============ MOBILE VERTICAL TIMELINE FALLBACK ============ */}
      <ol className="md:hidden relative space-y-6 list-none m-0 p-0 pl-8 border-l-2 border-dashed border-[#171717]/15 ml-4">
        {steps.map((item, idx) => {
          const Icon = STEP_ICONS[idx] ?? Rocket;
          const isActive = idx < activeCount;
          return (
            <li key={item.step} className="relative">
              <span
                className={`absolute -left-[49px] top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  isActive
                    ? 'border-[#FF5400] bg-[#FFFFFF] text-[#C83E00]'
                    : 'border-[#171717]/20 bg-[#F8EEE8] text-[#5C524B]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
              <span className="font-nichrome text-xs tracking-[0.14em] text-[#C83E00] tabular-nums block">
                {item.step}
              </span>
              <h3 className="font-nichrome font-bold uppercase text-lg leading-tight text-[#171717] mt-0.5 mb-1 m-0">
                {item.title}
              </h3>
              <p className="font-montreal text-sm text-[#5C524B] leading-relaxed m-0">
                {item.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
