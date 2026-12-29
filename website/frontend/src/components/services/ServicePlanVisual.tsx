'use client';

import React from 'react';
import {
  MessageSquare,
  Search,
  Target,
  Compass,
  FileText,
  GitBranch,
  LayoutTemplate,
  Palette,
  SlidersHorizontal,
  Eye,
  FolderCog,
  Code2,
  Plug,
  Database,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Rocket,
  KeyRound,
  TrendingUp,
} from 'lucide-react';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  title?: string;
  steps?: ProcessStepItem[];
  indexLabel?: string;
}

const STEPS_20 = [
  { label: 'Brief', Icon: MessageSquare },
  { label: 'Audit', Icon: Search },
  { label: 'Goals', Icon: Target },
  { label: 'Research', Icon: Compass },
  { label: 'Scope', Icon: FileText },
  { label: 'Flow', Icon: GitBranch },
  { label: 'Wireframe', Icon: LayoutTemplate },
  { label: 'Design', Icon: Palette },
  { label: 'Tokens', Icon: SlidersHorizontal },
  { label: 'Review', Icon: Eye },
  { label: 'Setup', Icon: FolderCog },
  { label: 'Code', Icon: Code2 },
  { label: 'APIs', Icon: Plug },
  { label: 'Data', Icon: Database },
  { label: 'Speed', Icon: Zap },
  { label: 'Test', Icon: CheckCircle2 },
  { label: 'Security', Icon: ShieldCheck },
  { label: 'Deploy', Icon: Rocket },
  { label: 'Handover', Icon: KeyRound },
  { label: 'Grow', Icon: TrendingUp },
];

// Compact 4-row horizontal serpentine path (L->R, R->L, L->R, R->L)
const CURVE_PATH =
  'M 56 44 H 484 A 42 42 0 0 1 484 128 H 56 A 42 42 0 0 0 56 212 H 484 A 42 42 0 0 1 484 296 H 56';

const X_COLS = [66, 168, 270, 372, 474];
const ROW_YS = [44, 128, 212, 296];

const NODE_POSITIONS = [
  // Row 1: L -> R
  ...X_COLS.map((x) => ({ x, y: ROW_YS[0] })),
  // Row 2: R -> L
  ...[...X_COLS].reverse().map((x) => ({ x, y: ROW_YS[1] })),
  // Row 3: L -> R
  ...X_COLS.map((x) => ({ x, y: ROW_YS[2] })),
  // Row 4: R -> L
  ...[...X_COLS].reverse().map((x) => ({ x, y: ROW_YS[3] })),
];

export function ServicePlanVisual(_props: ServicePlanVisualProps) {
  return (
    <div className="af-20-flow relative w-full max-w-[540px] mx-auto select-none">
      {/* Compact serpentine track */}
      <svg
        viewBox="0 0 540 352"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Base dotted track */}
        <path
          d={CURVE_PATH}
          stroke="rgba(23,23,23,0.16)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />

        {/* Animated burnt-orange path drawing from start to end */}
        <path
          d={CURVE_PATH}
          stroke="#FF5400"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="100"
          className="af-20-draw"
        />

        {/* Traveling pulse packet */}
        <path
          d={CURVE_PATH}
          stroke="#C83E00"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="5 95"
          className="af-20-pulse"
        />

        {/* Start & end anchor dots */}
        <circle cx="56" cy="44" r="4.5" fill="#171717" />
        <circle cx="56" cy="296" r="4.5" fill="#FF5400" />
      </svg>

      {/* 20 compact icon + single-word milestone nodes */}
      {STEPS_20.map(({ label, Icon }, idx) => {
        const pos = NODE_POSITIONS[idx];
        const leftPct = (pos.x / 540) * 100;
        const topPct = (pos.y / 352) * 100;

        return (
          <div
            key={label}
            className="absolute flex flex-col items-center af-20-step"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              animationDelay: `${idx * 0.65}s`,
            }}
          >
            <div
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#171717]/[0.14] text-[#171717] af-20-node shadow-[0_3px_10px_rgba(23,23,23,0.07)]"
              style={{ animationDelay: `${idx * 0.65}s` }}
            >
              <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </div>
            <span className="mt-1 rounded bg-[#F8EEE8]/90 px-1 font-montreal text-[10px] font-semibold leading-none tracking-[0.02em] text-[#333333] whitespace-nowrap">
              {label}
            </span>
          </div>
        );
      })}

      <style>{`
        .af-20-flow .af-20-draw {
          stroke-dasharray: 100;
          animation: af-20-draw 13s ease-in-out infinite;
        }
        .af-20-flow .af-20-pulse {
          animation: af-20-pulse 9s linear infinite;
        }
        .af-20-flow .af-20-node {
          animation: af-20-node 13s ease-in-out infinite;
        }
        .af-20-flow .af-20-step {
          animation: af-20-step 13s ease-in-out infinite;
        }
        @keyframes af-20-draw {
          0% { stroke-dashoffset: 100; opacity: 0.35; }
          72%, 90% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -100; opacity: 0.25; }
        }
        @keyframes af-20-pulse {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes af-20-node {
          0%, 100% {
            background-color: #FFFFFF;
            border-color: rgba(23,23,23,0.14);
            color: #171717;
            transform: scale(1);
          }
          8%, 18% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: scale(1.12);
            box-shadow: 0 8px 18px rgba(255,84,0,0.3);
          }
        }
        @keyframes af-20-step {
          0%, 100% { opacity: 0.78; }
          8%, 18% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-20-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
