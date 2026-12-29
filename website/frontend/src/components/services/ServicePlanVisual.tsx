'use client';

import React from 'react';
import {
  Search,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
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

function StepMiniGraphic({ index }: { index: number }) {
  const i = index % 5;

  if (i === 0) {
    // Discovery / radar scan mini graphic
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" fill="none" aria-hidden="true">
        <circle cx="32" cy="20" r="14" stroke="rgba(23,23,23,0.14)" strokeWidth="1.4" />
        <circle cx="32" cy="20" r="8" stroke="rgba(200,62,0,0.4)" strokeWidth="1.4" className="af-mini-ripple" />
        <circle cx="32" cy="20" r="3" fill="#FF5400" />
        <circle cx="44" cy="12" r="2.2" fill="#171717" className="af-mini-blink" />
        <circle cx="20" cy="27" r="2" fill="#C83E00" className="af-mini-blink" style={{ animationDelay: '-0.5s' }} />
      </svg>
    );
  }

  if (i === 1) {
    // Blueprint / wireframe cards mini graphic
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="52" height="26" rx="5" fill="#FFFFFF" stroke="rgba(23,23,23,0.16)" strokeWidth="1.3" />
        <rect x="12" y="13" width="16" height="14" rx="3" fill="#F0E3DA" stroke="#C83E00" strokeWidth="1" className="af-mini-pulse" />
        <rect x="33" y="13" width="19" height="4" rx="2" fill="#171717" className="af-mini-type" />
        <rect x="33" y="20" width="14" height="3" rx="1.5" fill="rgba(23,23,23,0.3)" className="af-mini-type" style={{ animationDelay: '-0.4s' }} />
        <rect x="33" y="25" width="10" height="3" rx="1.5" fill="#FF5400" />
      </svg>
    );
  }

  if (i === 2) {
    // Build / live code lines mini graphic
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="52" height="26" rx="5" fill="#171717" />
        <circle cx="13" cy="13" r="1.6" fill="#FF5400" />
        <circle cx="18" cy="13" r="1.6" fill="rgba(255,255,255,0.4)" />
        <rect x="12" y="18" width="24" height="2.8" rx="1.4" fill="#FF5400" className="af-mini-type" />
        <rect x="12" y="23" width="34" height="2.5" rx="1.25" fill="rgba(255,255,255,0.6)" className="af-mini-type" style={{ animationDelay: '-0.3s' }} />
        <rect x="12" y="27.5" width="20" height="2.5" rx="1.25" fill="rgba(255,255,255,0.35)" className="af-mini-type" style={{ animationDelay: '-0.6s' }} />
      </svg>
    );
  }

  if (i === 3) {
    // Test / QA checkmarks mini graphic
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="52" height="26" rx="5" fill="#FFFFFF" stroke="rgba(23,23,23,0.16)" strokeWidth="1.3" />
        <circle cx="16" cy="15" r="3.5" fill="#FF5400" />
        <path d="M14.5 15l1 1 2.2-2.2" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="13.5" width="28" height="3" rx="1.5" fill="rgba(23,23,23,0.7)" />
        <circle cx="16" cy="25" r="3.5" fill="#171717" />
        <path d="M14.5 25l1 1 2.2-2.2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="23.5" width="22" height="3" rx="1.5" fill="rgba(23,23,23,0.35)" />
        <line x1="6" y1="20" x2="58" y2="20" stroke="#FF5400" strokeWidth="1.2" opacity="0.55" className="af-mini-scan" />
      </svg>
    );
  }

  // Launch / growth bars mini graphic
  return (
    <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" fill="none" aria-hidden="true">
      <rect x="10" y="24" width="7" height="10" rx="2" fill="#F0E3DA" className="af-mini-rise" />
      <rect x="21" y="19" width="7" height="15" rx="2" fill="rgba(23,23,23,0.22)" className="af-mini-rise" style={{ animationDelay: '-0.25s' }} />
      <rect x="32" y="14" width="7" height="20" rx="2" fill="#C83E00" className="af-mini-rise" style={{ animationDelay: '-0.5s' }} />
      <rect x="43" y="8" width="7" height="26" rx="2" fill="#FF5400" className="af-mini-rise" style={{ animationDelay: '-0.75s' }} />
      <path d="M10 21L26 15L38 11L50 6" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" pathLength="100" className="af-mini-draw" />
    </svg>
  );
}

export function ServicePlanVisual({ steps }: ServicePlanVisualProps) {
  return (
    <div className="af-plan-flow relative w-full py-2">
      {/* Vertical connecting rail */}
      <div className="relative pl-16 sm:pl-[4.5rem] space-y-5">
        {/* Base muted line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[23px] top-6 bottom-6 w-[2px] rounded-full bg-[#171717]/[0.12]"
        />
        {/* Animated burnt-orange progress beam */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[23px] top-6 bottom-6 w-[2px] rounded-full origin-top af-plan-beam"
          style={{
            background:
              'linear-gradient(180deg, #FF5400 0%, #C83E00 78%, rgba(255,84,0,0) 100%)',
          }}
        />

        {steps.map((s, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          return (
            <div
              key={s.step}
              className="relative flex items-center justify-between gap-4 af-plan-step"
              style={{ animationDelay: `${idx * 0.9}s` }}
            >
              {/* Visual icon node sitting directly on the beam */}
              <div
                aria-hidden="true"
                className="absolute -left-16 sm:-left-[4.5rem] top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.12] text-[#171717] af-plan-icon-node"
                style={{ animationDelay: `${idx * 0.9}s` }}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
                <span className="sr-only">Step {s.step}</span>
              </div>

              {/* Clean open text content (no box/background) */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-nichrome text-base font-bold text-[#C83E00] tabular-nums leading-none">
                    {s.step}
                  </span>
                  <ArrowRight
                    className="h-3 w-3 text-[#C83E00]/60 af-plan-arrow"
                    style={{ animationDelay: `${idx * 0.9}s` }}
                    aria-hidden="true"
                  />
                  <p className="font-nichrome font-bold uppercase text-lg sm:text-xl text-[#171717] leading-none m-0">
                    {s.title}
                  </p>
                </div>
                <p className="font-montreal text-xs sm:text-sm text-[#5C524B] leading-relaxed m-0 mt-1">
                  {s.description}
                </p>
              </div>

              {/* Mini animated visual illustrating this exact phase */}
              <div className="hidden sm:block shrink-0">
                <StepMiniGraphic index={idx} />
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .af-plan-flow .af-plan-beam { animation: af-plan-beam 4.5s ease-in-out infinite; }
        .af-plan-flow .af-plan-icon-node { animation: af-plan-icon-node 4.5s ease-in-out infinite; }
        .af-plan-flow .af-plan-step { animation: af-plan-step 4.5s ease-in-out infinite; }
        .af-plan-flow .af-plan-arrow { animation: af-plan-arrow 4.5s ease-in-out infinite; }
        .af-plan-flow .af-mini-ripple { transform-box: fill-box; transform-origin: center; animation: af-mini-ripple 2.4s ease-out infinite; }
        .af-plan-flow .af-mini-blink { animation: af-mini-blink 1.4s ease-in-out infinite; }
        .af-plan-flow .af-mini-pulse { transform-box: fill-box; transform-origin: center; animation: af-mini-pulse 2.2s ease-in-out infinite; }
        .af-plan-flow .af-mini-type { transform-box: fill-box; transform-origin: left; animation: af-mini-type 3.2s ease-out infinite; }
        .af-plan-flow .af-mini-scan { animation: af-mini-scan 2.8s ease-in-out infinite; }
        .af-plan-flow .af-mini-rise { transform-box: fill-box; transform-origin: bottom; animation: af-mini-rise 2.4s ease-in-out infinite; }
        .af-plan-flow .af-mini-draw { stroke-dasharray: 100; animation: af-mini-draw 3.2s ease-in-out infinite; }
        @keyframes af-plan-beam {
          0% { transform: scaleY(0); opacity: 0.35; }
          65%, 85% { transform: scaleY(1); opacity: 1; }
          100% { transform: scaleY(1); opacity: 0; }
        }
        @keyframes af-plan-icon-node {
          0%, 100% {
            background-color: #FFFFFF;
            border-color: rgba(23,23,23,0.14);
            color: #171717;
            transform: translateY(-50%) scale(1);
            box-shadow: 0 2px 8px rgba(23,23,23,0.06);
          }
          16%, 32% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: translateY(-50%) scale(1.08);
            box-shadow: 0 8px 20px rgba(255,84,0,0.28);
          }
        }
        @keyframes af-plan-step {
          0%, 100% { opacity: 0.72; transform: translateX(0); }
          16%, 32% { opacity: 1; transform: translateX(4px); }
        }
        @keyframes af-plan-arrow {
          0%, 100% { opacity: 0.35; transform: translateX(0); }
          16%, 32% { opacity: 1; transform: translateX(3px); }
        }
        @keyframes af-mini-ripple { 0% { transform: scale(0.75); opacity: 0.9; } 100% { transform: scale(1.65); opacity: 0; } }
        @keyframes af-mini-blink { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
        @keyframes af-mini-pulse { 50% { transform: scale(1.06); } }
        @keyframes af-mini-type { 0% { transform: scaleX(0.15); } 40%, 85% { transform: scaleX(1); } 100% { transform: scaleX(0.15); } }
        @keyframes af-mini-scan { 0%, 100% { transform: translateY(-10px); opacity: 0; } 20%, 80% { opacity: 0.65; } 50% { transform: translateY(10px); } }
        @keyframes af-mini-rise { 50% { transform: scaleY(0.62); } }
        @keyframes af-mini-draw { 0% { stroke-dashoffset: 100; } 45%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -100; } }
        @media (prefers-reduced-motion: reduce) {
          .af-plan-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
