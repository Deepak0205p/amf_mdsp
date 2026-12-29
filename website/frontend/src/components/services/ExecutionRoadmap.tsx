'use client';

import React, { useEffect, useState } from 'react';
import { DEFAULT_STEPS, STEPS_BY_SLUG } from './ServicePlanVisual';

export interface ExecutionStep {
  step: string;
  title: string;
  description: string;
}

interface ExecutionRoadmapProps {
  slug: string;
  steps?: ExecutionStep[];
}

const COLS = 5;
const ROWS = 4;
const TOTAL = COLS * ROWS;

const CYCLE_MS = 14000;
const DRAW_END = 0.76;
const HOLD_END = 0.94;

// Coordinates in viewBox 0 0 1000 520
const COL_X = [100, 300, 500, 700, 900];
const ROW_Y = [65, 195, 325, 455];

// Continuous serpentine S-curve path connecting all 20 nodes strictly in order 01 -> 20
const SERPENTINE_PATH = [
  `M ${COL_X[0]} ${ROW_Y[0]}`,
  `L ${COL_X[4]} ${ROW_Y[0]}`,
  `C 985 ${ROW_Y[0]}, 985 ${ROW_Y[1]}, ${COL_X[4]} ${ROW_Y[1]}`,
  `L ${COL_X[0]} ${ROW_Y[1]}`,
  `C 15 ${ROW_Y[1]}, 15 ${ROW_Y[2]}, ${COL_X[0]} ${ROW_Y[2]}`,
  `L ${COL_X[4]} ${ROW_Y[2]}`,
  `C 985 ${ROW_Y[2]}, 985 ${ROW_Y[3]}, ${COL_X[4]} ${ROW_Y[3]}`,
  `L ${COL_X[0]} ${ROW_Y[3]}`,
].join(' ');

export function ExecutionRoadmap({ slug }: ExecutionRoadmapProps) {
  const nodes = (STEPS_BY_SLUG[slug] ?? DEFAULT_STEPS).slice(0, TOTAL);
  const [activeCount, setActiveCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setActiveCount(nodes.length);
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
        setActiveCount(Math.min(nodes.length, Math.floor(p * nodes.length) + 1));
      } else if (t <= HOLD_END) {
        setProgress(1);
        setActiveCount(nodes.length);
      } else {
        setProgress(0);
        setActiveCount(0);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [nodes.length]);

  const dashOffset = reducedMotion ? 0 : 100 - progress * 100;
  const activeNode = activeCount > 0 ? nodes[activeCount - 1] : nodes[0];

  // Arrange into 4 serpentine rows for desktop rendering
  const rows = Array.from({ length: ROWS }, (_, r) => {
    const slice = nodes.slice(r * COLS, (r + 1) * COLS).map((node, i) => ({
      ...node,
      idx: r * COLS + i,
    }));
    return r % 2 === 1 ? slice.reverse() : slice;
  });

  return (
    <div className="w-full">
      {/* Compact live status bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF5400]" />
          <span className="font-nichrome text-xs uppercase tracking-[0.14em] text-[#5C524B] tabular-nums">
            {String(activeCount || 1).padStart(2, '0')} / {nodes.length}
          </span>
          <span className="font-nichrome text-sm font-bold uppercase tracking-[0.06em] text-[#171717]">
            {activeNode?.label}
          </span>
        </div>
        <div className="h-1 w-32 sm:w-44 overflow-hidden rounded-full bg-[#171717]/10">
          <div
            className="h-full rounded-full bg-[#FF5400]"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>

      {/* ============ DESKTOP / TABLET 20-STEP SERPENTINE S-CURVE ============ */}
      <div className="hidden md:block relative w-full h-[520px]">
        {/* Continuous SVG S-curve background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <path
            d={SERPENTINE_PATH}
            stroke="#171717"
            strokeOpacity="0.13"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <path
            d={SERPENTINE_PATH}
            pathLength={100}
            stroke="#FF5400"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
          />
        </svg>

        {/* 4 rows of 5 nodes centered precisely on the SVG path */}
        <div className="relative z-10 flex h-full flex-col justify-between">
          {rows.map((rowItems, rowIdx) => (
            <ol
              key={rowIdx}
              className="grid grid-cols-5 items-center h-[130px] list-none m-0 p-0"
            >
              {rowItems.map((item) => {
                const Icon = item.Icon;
                const isActive = item.idx < activeCount;
                const isCurrent =
                  item.idx === activeCount - 1 && progress < 1 && !reducedMotion;

                return (
                  <li
                    key={`${slug}-${item.idx}`}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <div
                      className={`relative flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'border-[#FF5400] bg-[#FFFFFF] text-[#C83E00] shadow-[0_10px_28px_-6px_rgba(255,84,0,0.38)]'
                          : 'border-[#171717]/15 bg-[#F8EEE8] text-[#5C524B]'
                      } ${isCurrent ? 'scale-110 ring-4 ring-[#FF5400]/20' : 'scale-100'}`}
                    >
                      <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={2} />
                      <span
                        className={`absolute -top-2 -right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 font-nichrome text-[10px] font-bold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#171717] text-[#F8EEE8]'
                            : 'bg-[#E6D9D0] text-[#5C524B]'
                        }`}
                      >
                        {String(item.idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span
                      className={`mt-2.5 font-nichrome text-xs lg:text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 ${
                        isActive ? 'text-[#171717]' : 'text-[#5C524B]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          ))}
        </div>
      </div>

      {/* ============ MOBILE 2-COLUMN COMPACT FALLBACK ============ */}
      <ol className="md:hidden grid grid-cols-2 gap-3 list-none m-0 p-0">
        {nodes.map((item, idx) => {
          const Icon = item.Icon;
          const isActive = idx < activeCount;
          return (
            <li
              key={`${slug}-m-${idx}`}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors duration-300 ${
                isActive
                  ? 'border-[#FF5400]/50 bg-[#FFFFFF]'
                  : 'border-[#171717]/10 bg-[#F8EEE8]'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  isActive
                    ? 'bg-[#FF5400]/12 text-[#C83E00]'
                    : 'bg-[#171717]/[0.06] text-[#5C524B]'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <span className="block font-nichrome text-[10px] text-[#C83E00] tabular-nums leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="block truncate font-nichrome text-xs font-bold uppercase text-[#171717]">
                  {item.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
