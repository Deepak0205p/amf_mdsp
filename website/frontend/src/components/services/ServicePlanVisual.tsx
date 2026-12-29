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

export function ServicePlanVisual({ steps }: ServicePlanVisualProps) {
  return (
    <div className="af-plan-flow relative w-full py-2">
      {/* Vertical connecting rail */}
      <div className="relative pl-16 sm:pl-[4.5rem] space-y-6">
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
              className="relative flex items-start gap-4 af-plan-step"
              style={{ animationDelay: `${idx * 0.9}s` }}
            >
              {/* Visual icon node sitting directly on the beam */}
              <div
                aria-hidden="true"
                className="absolute -left-16 sm:-left-[4.5rem] top-0.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.12] text-[#171717] af-plan-icon-node"
                style={{ animationDelay: `${idx * 0.9}s` }}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
                <span className="sr-only">Step {s.step}</span>
              </div>

              {/* Clean open text content (no box/background) */}
              <div className="min-w-0 pt-0.5">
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
                <p className="font-montreal text-xs sm:text-sm text-[#5C524B] leading-relaxed m-0 mt-1.5">
                  {s.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .af-plan-flow .af-plan-beam {
          animation: af-plan-beam 4.5s ease-in-out infinite;
        }
        .af-plan-flow .af-plan-icon-node {
          animation: af-plan-icon-node 4.5s ease-in-out infinite;
        }
        .af-plan-flow .af-plan-step {
          animation: af-plan-step 4.5s ease-in-out infinite;
        }
        .af-plan-flow .af-plan-arrow {
          animation: af-plan-arrow 4.5s ease-in-out infinite;
        }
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
            transform: scale(1);
            box-shadow: 0 2px 8px rgba(23,23,23,0.06);
          }
          16%, 32% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: scale(1.08);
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
        @media (prefers-reduced-motion: reduce) {
          .af-plan-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
