'use client';

import React, { useId, useState } from 'react';
import {
  ChevronDown,
  Compass,
  LayoutTemplate,
  FileCheck2,
  PenTool,
  Palette,
  Eye,
  Code2,
  SlidersHorizontal,
  Gauge,
  Rocket,
  Globe,
  KeyRound,
  CheckCircle2,
  Inbox,
} from 'lucide-react';
import type { PhaseProcess, RoadmapPhase } from '@/data/phaseRoadmaps';

interface PhaseRoadmapProps {
  data: RoadmapPhase[];
}

function ProcessIcon({ icon }: { icon: PhaseProcess['icon'] }) {
  const props = { className: 'h-4 w-4 shrink-0', strokeWidth: 2.2, 'aria-hidden': true as const };
  switch (icon) {
    case 'compass':
      return <Compass {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
    case 'scope':
      return <FileCheck2 {...props} />;
    case 'wireframe':
      return <PenTool {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'review':
      return <Eye {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'features':
      return <SlidersHorizontal {...props} />;
    case 'speed':
      return <Gauge {...props} />;
    case 'launch':
      return <Rocket {...props} />;
    case 'seo':
      return <Globe {...props} />;
    case 'handover':
      return <KeyRound {...props} />;
  }
}

function PhaseDetailContent({ phase }: { phase: RoadmapPhase }) {
  return (
    <div className="pr-panel">
      {/* Detail header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#171717]/15 pb-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-md bg-[#C83E00] px-2.5 py-1 font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
              {phase.badge}
            </span>
            <span className="font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#5C524B] tabular-nums">
              Step {phase.number} of 04
            </span>
          </div>
          <h3 className="mt-3 font-nichrome text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] text-[#171717] m-0">
            {phase.title}
          </h3>
          <p className="mt-1.5 font-montreal text-sm sm:text-base text-[#333333] leading-relaxed m-0">
            {phase.summary}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#171717]/15 bg-[#F8EEE8] font-nichrome text-xl font-bold text-[#171717] tabular-nums"
        >
          {phase.number}
        </span>
      </div>

      {/* 3 numbered processes with visual icons & clear sub-points */}
      <ol className="space-y-3.5 list-none m-0 p-0 mb-6">
        {phase.processes.map((proc, idx) => (
          <li
            key={proc.title}
            className="pr-step rounded-xl border border-[#171717]/14 bg-[#F8EEE8] p-4 sm:p-5"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#171717] text-[#FFFFFF] mt-0.5">
                <ProcessIcon icon={proc.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-nichrome text-xs font-bold text-[#C83E00] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-nichrome text-base sm:text-lg font-bold uppercase tracking-[0.01em] text-[#171717] m-0">
                    {proc.title}
                  </h4>
                </div>
                <p className="mt-1 font-montreal text-xs sm:text-sm text-[#333333] leading-relaxed m-0">
                  {proc.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2 list-none p-0 m-0">
                  {proc.points.map((pt) => (
                    <li
                      key={pt}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/12 bg-[#FFFFFF] px-3 py-1 font-montreal text-xs font-medium text-[#171717]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C83E00]"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* High-contrast outcome pair: You get / We need from you */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-xl border-2 border-[#C83E00]/35 bg-[#FFFFFF] p-4 shadow-[0_8px_20px_-14px_rgba(200,62,0,0.22)]">
          <div className="flex items-center gap-2 mb-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
            <span className="font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#C83E00]">
              You get
            </span>
          </div>
          <p className="font-montreal text-sm font-medium text-[#171717] leading-snug m-0">
            {phase.youGet}
          </p>
        </div>

        <div className="rounded-xl border-2 border-[#171717] bg-[#171717] p-4 text-[#FFFFFF]">
          <div className="flex items-center gap-2 mb-1.5">
            <Inbox className="h-4 w-4 text-[#FF5400] shrink-0" aria-hidden="true" />
            <span className="font-nichrome text-xs font-bold uppercase tracking-[0.12em] text-[#FF5400]">
              We need from you
            </span>
          </div>
          <p className="font-montreal text-sm text-[#FFFFFF] leading-snug m-0">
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
  const progressPct = data.length > 1 ? (activeIndex / (data.length - 1)) * 100 : 100;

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
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div className="pr-root w-full">
      {/* ============ DESKTOP: 35% calendar rail + cards / 65% detail panel ============ */}
      <div className="hidden md:grid md:grid-cols-[36%_1fr] gap-6 lg:gap-8 items-start">
        {/* Left calendar-style vertical timeline with visible connecting dots */}
        <div
          role="tablist"
          aria-label="Project phases"
          aria-orientation="vertical"
          className="relative pl-9 flex flex-col gap-3.5"
        >
          {/* Visible vertical rail OUTSIDE the cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] top-8 bottom-8 w-[2px] bg-[#171717]/20"
          >
            <div
              className="w-full bg-[#C83E00] transition-all duration-300 ease-out"
              style={{ height: `${progressPct}%` }}
            />
          </div>

          {data.map((phase, idx) => {
            const isActive = idx === activeIndex;
            const isReached = idx <= activeIndex;

            return (
              <div key={phase.badge} className="relative">
                {/* Connecting milestone dot on the rail */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-[32px] top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                    isActive
                      ? 'border-[#C83E00] bg-[#C83E00] ring-4 ring-[#C83E00]/20 scale-110'
                      : isReached
                        ? 'border-[#171717] bg-[#171717]'
                        : 'border-[#171717]/35 bg-[#FFFFFF]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive || isReached ? 'bg-[#FFFFFF]' : 'bg-[#171717]/35'
                    }`}
                  />
                </span>

                <button
                  id={`${baseId}-tab-${idx}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group flex w-full items-start gap-3.5 text-left rounded-2xl border-2 p-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EEE8] ${
                    isActive
                      ? 'border-[#C83E00] bg-[#FFFFFF] shadow-[0_14px_30px_-14px_rgba(200,62,0,0.28)]'
                      : 'border-[#171717]/15 bg-[#FFFFFF] hover:border-[#171717]/40 shadow-[0_6px_16px_-12px_rgba(23,23,23,0.12)]'
                  }`}
                >
                  {/* Calendar-style date/number tile */}
                  <span
                    className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-[#C83E00] bg-[#C83E00] text-[#FFFFFF]'
                        : 'border-[#171717]/15 bg-[#F8EEE8] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span className="font-nichrome text-[9px] font-bold uppercase tracking-[0.1em] opacity-85 leading-none">
                      PH
                    </span>
                    <span className="font-nichrome text-lg font-bold leading-tight tabular-nums">
                      {phase.number}
                    </span>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={`inline-block font-nichrome text-[11px] font-bold uppercase tracking-[0.12em] ${
                        isActive ? 'text-[#C83E00]' : 'text-[#5C524B]'
                      }`}
                    >
                      {phase.badge}
                    </span>
                    <span className="mt-0.5 block font-nichrome text-lg lg:text-xl font-bold uppercase tracking-[-0.01em] text-[#171717] leading-tight">
                      {phase.title}
                    </span>
                    <span className="mt-1 block font-montreal text-xs text-[#333333] leading-snug">
                      {phase.summary}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Right detail panel */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          className="rounded-2xl border-2 border-[#171717]/15 bg-[#FFFFFF] p-6 lg:p-8 shadow-[0_18px_40px_-20px_rgba(23,23,23,0.16)]"
        >
          <PhaseDetailContent key={activeIndex} phase={activePhase} />
        </div>
      </div>

      {/* ============ MOBILE: Accordion (< 768px) with visible rail + dots ============ */}
      <div className="md:hidden relative pl-8 space-y-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[9px] top-6 bottom-6 w-[2px] bg-[#171717]/20"
        />
        {data.map((phase, idx) => {
          const isOpen = idx === activeIndex;
          const panelId = `${baseId}-acc-panel-${idx}`;
          const btnId = `${baseId}-acc-btn-${idx}`;
          return (
            <div key={`${phase.badge}-m`} className="relative">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-[30px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  isOpen
                    ? 'border-[#C83E00] bg-[#C83E00] ring-4 ring-[#C83E00]/20'
                    : 'border-[#171717]/35 bg-[#FFFFFF]'
                }`}
              />
              <div
                className={`rounded-2xl border-2 transition-colors ${
                  isOpen
                    ? 'border-[#C83E00] bg-[#FFFFFF] shadow-[0_12px_26px_-14px_rgba(200,62,0,0.22)]'
                    : 'border-[#171717]/15 bg-[#FFFFFF]'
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
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg border ${
                        isOpen
                          ? 'border-[#C83E00] bg-[#C83E00] text-[#FFFFFF]'
                          : 'border-[#171717]/15 bg-[#F8EEE8] text-[#171717]'
                      }`}
                    >
                      <span className="font-nichrome text-[8px] font-bold uppercase leading-none opacity-85">
                        PH
                      </span>
                      <span className="font-nichrome text-sm font-bold leading-tight tabular-nums">
                        {phase.number}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <span className="block font-nichrome text-[11px] font-bold uppercase tracking-[0.12em] text-[#C83E00]">
                        {phase.badge}
                      </span>
                      <span className="block font-nichrome text-lg font-bold uppercase text-[#171717] leading-tight">
                        {phase.title}
                      </span>
                    </div>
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
