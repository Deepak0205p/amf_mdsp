'use client';

import React from 'react';
import {
  Search,
  GitBranch,
  Layers,
  Code2,
  Plug,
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

const STEP_ICONS = [
  Search,
  GitBranch,
  Layers,
  Code2,
  Plug,
  ShieldCheck,
  Rocket,
];

// Extended 7-node serpentine S-curve path
const CURVE_PATH =
  'M 90 42 C 260 42, 430 42, 430 112 C 430 182, 90 156, 90 226 C 90 296, 430 270, 430 340 C 430 410, 90 384, 90 454 C 90 524, 430 498, 430 568 C 430 622, 220 626, 90 626';

const NODE_POSITIONS = [
  { x: 90, y: 42, align: 'right' as const },   // 01
  { x: 430, y: 112, align: 'left' as const },  // 02
  { x: 90, y: 226, align: 'right' as const },  // 03
  { x: 430, y: 340, align: 'left' as const },  // 04
  { x: 90, y: 454, align: 'right' as const },  // 05
  { x: 430, y: 568, align: 'left' as const },  // 06
  { x: 90, y: 626, align: 'right' as const },  // 07
];

function shortOneLiner(text: string): string {
  const firstSentence = text.split(/[.,—]/)[0]?.trim() || text.trim();
  if (firstSentence.length <= 46) return firstSentence;
  return `${firstSentence.slice(0, 43).trimEnd()}…`;
}

function expandToSevenSteps(steps: ProcessStepItem[]): ProcessStepItem[] {
  const s = steps.length ? steps : [];
  if (s.length >= 7) return s.slice(0, 7);

  const s1 = s[0] ?? { step: '01', title: 'Discovery', description: 'Goals & requirements' };
  const s2 = s[1] ?? { step: '02', title: 'Blueprint', description: 'Flows & wireframes' };
  const s3 = s[2] ?? { step: '03', title: 'Build', description: 'Core implementation' };
  const s4 = s[3] ?? { step: '04', title: 'Test & QA', description: 'Speed & edge cases' };
  const s5 = s[4] ?? { step: '05', title: 'Launch', description: 'Live deploy & handover' };

  return [
    { step: '01', title: s1.title, description: s1.description },
    { step: '02', title: 'Scope & Plan', description: 'Timeline, milestones & architecture' },
    { step: '03', title: s2.title, description: s2.description },
    { step: '04', title: s3.title, description: s3.description },
    { step: '05', title: 'Integrations', description: 'APIs, data & live workflows' },
    { step: '06', title: s4.title, description: s4.description },
    { step: '07', title: s5.title, description: s5.description },
  ];
}

export function ServicePlanVisual({ steps }: ServicePlanVisualProps) {
  const displayedSteps = expandToSevenSteps(steps);

  return (
    <div className="af-serp-flow relative w-full max-w-[540px] mx-auto select-none">
      {/* Winding SVG path (background track + animated orange beam) */}
      <svg
        viewBox="0 0 520 672"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Soft muted base curve */}
        <path
          d={CURVE_PATH}
          stroke="rgba(23,23,23,0.14)"
          strokeWidth="2.8"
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
          strokeDasharray="6 94"
          className="af-serp-pulse"
        />
      </svg>

      {/* Positioned step nodes & one-liners anchored directly onto the S-curve */}
      {displayedSteps.map((s, idx) => {
        const pos = NODE_POSITIONS[idx];
        const Icon = STEP_ICONS[idx % STEP_ICONS.length];
        const leftPct = (pos.x / 520) * 100;
        const topPct = (pos.y / 672) * 100;
        const isRight = pos.align === 'right';

        return (
          <div
            key={s.step}
            className="absolute af-serp-step"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              animationDelay: `${idx * 0.72}s`,
            }}
          >
            {/* Visual icon circle sitting right on the curve */}
            <div
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.16] text-[#171717] af-serp-node shadow-[0_4px_14px_rgba(23,23,23,0.08)]"
              style={{ animationDelay: `${idx * 0.72}s` }}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#171717] font-montreal text-[10px] font-bold text-[#FFFFFF] tabular-nums">
                {s.step}
              </span>
            </div>

            {/* One-liner label positioned cleanly inside the curve bend */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-[185px] sm:w-[220px] ${
                isRight ? 'left-full ml-3.5 text-left' : 'right-full mr-3.5 text-right'
              }`}
            >
              <p className="font-nichrome font-bold uppercase text-sm sm:text-base leading-none text-[#171717] m-0">
                {s.title}
              </p>
              <p className="font-montreal text-xs text-[#5C524B] leading-snug m-0 mt-0.5">
                {shortOneLiner(s.description)}
              </p>
            </div>
          </div>
        );
      })}

      <style>{`
        .af-serp-flow .af-serp-draw {
          stroke-dasharray: 100;
          animation: af-serp-draw 5.8s ease-in-out infinite;
        }
        .af-serp-flow .af-serp-pulse {
          animation: af-serp-pulse 3.2s linear infinite;
        }
        .af-serp-flow .af-serp-node {
          animation: af-serp-node 5.8s ease-in-out infinite;
        }
        .af-serp-flow .af-serp-step {
          animation: af-serp-step 5.8s ease-in-out infinite;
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
          14%, 28% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: scale(1.1);
            box-shadow: 0 10px 24px rgba(255,84,0,0.3);
          }
        }
        @keyframes af-serp-step {
          0%, 100% { opacity: 0.78; }
          14%, 28% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-serp-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
