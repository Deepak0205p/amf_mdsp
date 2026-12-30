'use client';

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { RoadmapPhase } from '@/data/phaseRoadmaps';

interface PhaseRoadmapProps {
  data: RoadmapPhase[];
}

function PhaseDetailContent({ phase }: { phase: RoadmapPhase }) {
  return (
    <div className="pr-panel">
      <div className="mb-6 border-b border-[#171717]/10 pb-5">
        <span className="inline-block rounded-full bg-[#F0E3DA] px-3 py-1 font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#C83E00]">
          {phase.badge}
        </span>
        <h3 className="mt-3 font-nichrome text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] text-[#171717] m-0">
          {phase.title}
        </h3>
        <p className="mt-1.5 font-montreal text-sm sm:text-base text-[#5C524B] leading-relaxed m-0">
          {phase.summary}
        </p>
      </div>

      {/* 3 numbered processes with staggered entrance */}
      <ol className="space-y-4 list-none m-0 p-0 mb-6">
        {phase.processes.map((proc, idx) => (
          <li
            key={proc.title}
            className="pr-step rounded-xl border border-[#171717]/10 bg-[#F8EEE8]/70 px-4 py-3.5 sm:px-5 sm:py-4"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-nichrome text-sm font-bold text-[#C83E00] tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h4 className="font-nichrome text-base sm:text-lg font-bold uppercase tracking-[0.01em] text-[#171717] m-0">
                {proc.title}
              </h4>
            </div>
            <ul className="mt-2 ml-7 flex flex-wrap gap-x-5 gap-y-1.5 list-none p-0">
              {proc.points.map((pt) => (
                <li
                  key={pt}
                  className="relative pl-3 font-montreal text-sm text-[#333333] leading-snug"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.52em] h-1.5 w-1.5 rounded-full bg-[#FF5400]"
                  />
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      {/* You get & We need from you */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-[#C83E00]/20 bg-[#FFFFFF] p-4 shadow-[0_6px_18px_-12px_rgba(23,23,23,0.1)]">
          <span className="block font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#C83E00] mb-1">
            You get
          </span>
          <p className="font-montreal text-sm text-[#171717] leading-snug m-0">
            {phase.youGet}
          </p>
        </div>

        <div className="rounded-xl border border-[#171717]/12 bg-[#171717] p-4 text-[#FFFFFF]">
          <span className="block font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#FF5400] mb-1">
            We need from you
          </span>
          <p className="font-montreal text-sm text-white/90 leading-snug m-0">
            {phase.weNeed}
          </p>
        </div>
      </div>
    </div>
  );
}

export function PhaseRoadmap({ data }: PhaseRoadmapProps) {
  const baseId = useId().replace(/:/g, '');
  const [activeIndex, setActiveIndex] = useState(0);

  if (!data || data.length === 0) return null;

  const activePhase = data[activeIndex] ?? data[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      next = (idx + 1) % data.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      next = (idx - 1 + data.length) % data.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = data.length - 1;
    } else {
      return;
    }
    setActiveIndex(next);
    const btn = document.getElementById(`${baseId}-tab-${next}`);
    btn?.focus();
  };

  return (
    <div className="pr-root w-full">
      {/* ============ DESKTOP: 35% tabs list / 65% detail panel ============ */}
      <div className="hidden md:grid md:grid-cols-[35%_1fr] gap-6 lg:gap-8 items-start">
        {/* Left calendar-style vertical phase list */}
        <div className="relative">
          {/* Thin vertical connector behind cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-7 top-6 bottom-6 w-[2px] bg-[#171717]/12"
          />
          <div
            role="tablist"
            aria-label="Project phases"
            aria-orientation="vertical"
            className="relative z-10 flex flex-col gap-3.5"
          >
            {data.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={phase.badge}
                  id={`${baseId}-tab-${idx}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group w-full text-left rounded-2xl border p-4 lg:p-5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EEE8] ${
                    isActive
                      ? 'border-[#C83E00]/55 bg-[#FFFFFF] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.16)]'
                      : 'border-[#171717]/10 bg-[#FFFFFF]/70 hover:bg-[#FFFFFF] hover:border-[#171717]/25'
                  }`}
                >
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-nichrome text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? 'bg-[#C83E00] text-[#FFFFFF]'
                        : 'bg-[#F0E3DA] text-[#C83E00]'
                    }`}
                  >
                    {phase.badge}
                  </span>
                  <span
                    className={`mt-2.5 block font-nichrome text-xl font-bold uppercase tracking-[-0.01em] leading-tight transition-colors ${
                      isActive ? 'text-[#171717]' : 'text-[#333333] group-hover:text-[#171717]'
                    }`}
                  >
                    {phase.title}
                  </span>
                  <span className="mt-1 block font-montreal text-xs lg:text-[13px] text-[#5C524B] leading-snug">
                    {phase.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right detail panel */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-6 lg:p-8 shadow-[0_18px_40px_-20px_rgba(23,23,23,0.14)]"
        >
          <PhaseDetailContent key={activeIndex} phase={activePhase} />
        </div>
      </div>

      {/* ============ MOBILE: Accordion (< 768px) ============ */}
      <div className="md:hidden relative space-y-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-6 bottom-6 w-[2px] bg-[#171717]/12"
        />
        {data.map((phase, idx) => {
          const isOpen = idx === activeIndex;
          const panelId = `${baseId}-acc-panel-${idx}`;
          const btnId = `${baseId}-acc-btn-${idx}`;
          return (
            <div
              key={`${phase.badge}-m`}
              className={`relative z-10 rounded-2xl border transition-colors ${
                isOpen
                  ? 'border-[#C83E00]/50 bg-[#FFFFFF] shadow-[0_12px_26px_-14px_rgba(23,23,23,0.15)]'
                  : 'border-[#171717]/10 bg-[#FFFFFF]/80'
              }`}
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left cursor-pointer bg-transparent border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] rounded-2xl"
              >
                <div className="min-w-0">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-nichrome text-[11px] font-bold uppercase tracking-[0.12em] ${
                      isOpen
                        ? 'bg-[#C83E00] text-[#FFFFFF]'
                        : 'bg-[#F0E3DA] text-[#C83E00]'
                    }`}
                  >
                    {phase.badge}
                  </span>
                  <span className="mt-2 block font-nichrome text-lg font-bold uppercase text-[#171717] leading-tight">
                    {phase.title}
                  </span>
                  <span className="mt-0.5 block font-montreal text-xs text-[#5C524B] leading-snug">
                    {phase.summary}
                  </span>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[#C83E00] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-4 pb-5 pt-1"
                >
                  <PhaseDetailContent key={`m-${idx}`} phase={phase} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .pr-root .pr-panel {
          animation: pr-fade-slide 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .pr-root .pr-step {
          animation: pr-fade-slide 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes pr-fade-slide {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pr-root .pr-panel,
          .pr-root .pr-step {
            animation: none !important;
          }
          .pr-root * {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
