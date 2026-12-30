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

  return (
    <div
      className="relative w-full max-w-[560px] mx-auto py-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Subtle horizontal connecting track behind the 4 nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[44px] h-[2px] bg-[#171717]/15"
      >
        <div
          className="h-full bg-[#FF5400] transition-all duration-500 ease-out"
          style={{ width: `${(activeIdx / (steps.length - 1)) * 100}%` }}
        />
      </div>

      {/* 4 step titles — same order and labels as ExecutionRoadmap */}
      <ol className="relative z-10 grid grid-cols-4 gap-2 sm:gap-4 list-none m-0 p-0">
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[idx] ?? Rocket;
          const isActive = idx === activeIdx;
          const isReached = idx <= activeIdx;

          return (
            <li key={step.title} className="m-0 p-0">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-current={isActive ? 'step' : undefined}
                className="group flex w-full flex-col items-center text-center bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EEE8] rounded-xl"
              >
                <span
                  className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border-2 transition-all duration-300 ease-out ${
                    isActive
                      ? 'bg-[#C83E00] border-[#C83E00] text-[#FFFFFF] scale-110 ring-4 ring-[#FF5400]/20 shadow-[0_12px_26px_-6px_rgba(200,62,0,0.42)]'
                      : isReached
                        ? 'bg-[#171717] border-[#171717] text-[#F8EEE8]'
                        : 'bg-[#FFFFFF] border-[#171717]/12 text-[#171717] group-hover:border-[#171717]/30'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span
                  className={`mt-3 font-nichrome text-xs sm:text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-300 ${
                    isActive ? 'text-[#C83E00]' : 'text-[#5C524B] group-hover:text-[#171717]'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
