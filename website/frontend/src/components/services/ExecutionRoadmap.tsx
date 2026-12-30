'use client';

import React, { useEffect, useState } from 'react';
import { getExecutionSteps } from '@/data/executionRoadmap';

export interface ExecutionStep {
  step: string;
  title: string;
  description: string;
}

interface ExecutionRoadmapProps {
  slug: string;
  steps?: ExecutionStep[];
}

const STEP_DURATION_MS = 2500;

export function ExecutionRoadmap({ slug }: ExecutionRoadmapProps) {
  const steps = getExecutionSteps(slug);
  const [activeIndex, setActiveIndex] = useState(0);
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
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused, steps.length]);

  const progressPct = ((activeIndex + 1) / steps.length) * 100;

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Counter & progress header */}
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#171717]/10 pb-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 rounded-full transition-colors duration-300 ${
              isPaused && !reducedMotion ? 'bg-[#5C524B]' : 'bg-[#FF5400]'
            }`}
          />
          <span
            aria-live="polite"
            className="font-nichrome text-sm font-bold tracking-[0.14em] text-[#C83E00] tabular-nums"
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
          <span className="font-nichrome text-sm font-bold uppercase tracking-[0.06em] text-[#171717]">
            {steps[activeIndex]?.title}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="h-1 w-28 sm:w-44 overflow-hidden rounded-full bg-[#171717]/10"
        >
          <div
            className="h-full rounded-full bg-[#FF5400] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Single semantic list rendered once: vertical timeline on mobile, 1-row L->R on desktop */}
      <div className="relative">
        {/* Desktop horizontal connecting track */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[12.5%] right-[12.5%] top-[27px] h-[2px] bg-[#171717]/12"
        >
          <div
            className="h-full bg-[#FF5400] transition-all duration-500 ease-out"
            style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Mobile vertical connecting track */}
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute left-[23px] top-6 bottom-6 w-[2px] bg-[#171717]/12"
        >
          <div
            className="w-full bg-[#FF5400] transition-all duration-500 ease-out"
            style={{ width: '100%', height: `${(activeIndex / (steps.length - 1)) * 100}%` }}
          />
        </div>

        <ol className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-6 list-none m-0 p-0">
          {steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isReached = idx <= activeIndex;

            return (
              <li key={step.title} className="m-0 p-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className="group flex w-full flex-row md:flex-col items-start md:items-center gap-4 md:gap-0 text-left md:text-center bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EEE8] rounded-2xl"
                >
                  {/* Numbered node */}
                  <span
                    className={`relative flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full border-2 font-nichrome text-base md:text-lg font-bold tabular-nums transition-all duration-300 ${
                      isActive
                        ? 'border-[#FF5400] bg-[#171717] text-[#F8EEE8] shadow-[0_10px_26px_-6px_rgba(255,84,0,0.4)] scale-105'
                        : isReached
                          ? 'border-[#FF5400]/60 bg-[#FFFFFF] text-[#C83E00]'
                          : 'border-[#171717]/15 bg-[#F8EEE8] text-[#5C524B] group-hover:border-[#171717]/35 group-hover:text-[#171717]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Step content card */}
                  <span
                    className={`block w-full md:mt-5 rounded-2xl border px-4 py-4 md:px-5 md:py-5 transition-all duration-300 ${
                      isActive
                        ? 'border-[#FF5400]/45 bg-[#FFFFFF] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.16)]'
                        : 'border-[#171717]/10 bg-[#FFFFFF]/65 group-hover:border-[#171717]/20 group-hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <span
                      className={`block font-nichrome text-lg md:text-xl font-bold uppercase tracking-[-0.01em] leading-tight transition-colors duration-300 ${
                        isActive ? 'text-[#C83E00]' : 'text-[#171717]'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="mt-1.5 block font-montreal text-[13px] md:text-sm leading-relaxed text-[#5C524B]">
                      {step.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
