'use client';

import React from 'react';
import {
  Search,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
} from 'lucide-react';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  title?: string;
  steps: ProcessStepItem[];
  indexLabel?: string;
}

const STEP_ICONS = [Search, Layers, Code2, ShieldCheck, Rocket];

// Serpentine S-curve path matching the user's sketch (5 points from top-left to bottom-left)
const CURVE_PATH =
  'M 95 45 C 260 45, 430 45, 430 125 C 430 205, 95 170, 95 250 C 95 330, 430 295, 430 375 C 430 455, 190 465, 95 465';

const NODE_POSITIONS = [
  { x: 95, y: 45, align: 'right' as const },   // 01 top-left (text to the right)
  { x: 430, y: 125, align: 'left' as const },  // 02 upper-right (text to the left)
  { x: 95, y: 250, align: 'right' as const },  // 03 middle-left (text to the right)
  { x: 430, y: 375, align: 'left' as const },  // 04 lower-right (text to the left)
  { x: 95, y: 465, align: 'right' as const },  // 05 bottom-left (text to the right)
];

function shortOneLiner(text: string): string {
  const firstSentence = text.split(/[.,—]/)[0]?.trim() || text.trim();
  if (firstSentence.length <= 58) return firstSentence;
  return `${firstSentence.slice(0, 55).trimEnd()}…`;
}

export function ServicePlanVisual({ steps }: ServicePlanVisualProps) {
  const displayedSteps = steps.slice(0, 5);

  return (
    <div className="af-serp-flow relative w-full max-w-[540px] mx-auto select-none">
      {/* Winding SVG path (background track + animated orange beam) */}
      <svg
        viewBox="0 0 520 510"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Soft muted base curve */}
        <path
          d={CURVE_PATH}
          stroke="rgba(23,23,23,0.14)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 8"
        />

        {/* Animated burnt-orange path drawing from start to end */}
        <path
          d={CURVE_PATH}
          stroke="#FF5400"
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength="100"
          className="af-serp-draw"
        />

        {/* Subtle traveling pulse packet */}
        <path
          d={CURVE_PATH}
          stroke="#C83E00"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="7 93"
          className="af-serp-pulse"
        />
      </svg>

      {/* Positioned step nodes & one-liners anchored directly onto the S-curve */}
      {displayedSteps.map((s, idx) => {
        const pos = NODE_POSITIONS[idx];
        const Icon = STEP_ICONS[idx % STEP_ICONS.length];
        const leftPct = (pos.x / 520) * 100;
        const topPct = (pos.y / 510) * 100;
        const isRight = pos.align === 'right';

        return (
          <div
            key={s.step}
            className="absolute af-serp-step"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              animationDelay: `${idx * 0.95}s`,
            }}
          >
            {/* Visual icon circle sitting right on the curve */}
            <div
              className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.16] text-[#171717] af-serp-node shadow-[0_4px_14px_rgba(23,23,23,0.08)]"
              style={{ animationDelay: `${idx * 0.95}s` }}
            >
              <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#171717] font-montreal text-[10px] font-bold text-[#FFFFFF] tabular-nums">
                {s.step}
              </span>
            </div>

            {/* One-liner label positioned cleanly inside the curve bend */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-[195px] sm:w-[225px] ${
                isRight ? 'left-full ml-3.5 text-left' : 'right-full mr-3.5 text-right'
              }`}
            >
              <p className="font-nichrome font-bold uppercase text-base sm:text-lg leading-none text-[#171717] m-0">
                {s.title}
              </p>
              <p className="font-montreal text-xs text-[#5C524B] leading-snug m-0 mt-1">
                {shortOneLiner(s.description)}
              </p>
            </div>
          </div>
        );
      })}

      <style>{`
        .af-serp-flow .af-serp-draw {
          stroke-dasharray: 100;
          animation: af-serp-draw 5s ease-in-out infinite;
        }
        .af-serp-flow .af-serp-pulse {
          animation: af-serp-pulse 2.8s linear infinite;
        }
        .af-serp-flow .af-serp-node {
          animation: af-serp-node 5s ease-in-out infinite;
        }
        .af-serp-flow .af-serp-step {
          animation: af-serp-step 5s ease-in-out infinite;
        }
        @keyframes af-serp-draw {
          0% { stroke-dashoffset: 100; opacity: 0.4; }
          65%, 88% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -100; opacity: 0.25; }
        }
        @keyframes af-serp-pulse {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes af-serp-node {
          0%, 100% {
            background-color: #FFFFFF;
            border-color: rgba(23,23,23,0.16);
            color: #171717;
            transform: scale(1);
          }
          16%, 32% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: scale(1.1);
            box-shadow: 0 10px 24px rgba(255,84,0,0.3);
          }
        }
        @keyframes af-serp-step {
          0%, 100% { opacity: 0.8; }
          16%, 32% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-serp-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
