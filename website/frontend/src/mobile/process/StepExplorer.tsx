'use client';

import React from 'react';
import { processData } from '@/data/process';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Wrench } from 'lucide-react';
import type { StepExplorerProps } from '@/desktop/process/StepExplorer';

export function StepExplorer({ activeIndex, onChange }: StepExplorerProps) {
  const total = processData.length;
  const activeStep = processData[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === total - 1;

  const go = (delta: number) => {
    const next = Math.min(total - 1, Math.max(0, activeIndex + delta));
    if (next !== activeIndex) onChange(next);
  };

  if (!activeStep) return null;

  return (
    <section className="px-5 py-10 bg-[#F8EEE8]" aria-labelledby="phases-heading-mobile">
      <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]">
        Phases
      </span>
      <h2
        id="phases-heading-mobile"
        className="mt-3 font-nichrome uppercase text-[clamp(2rem,10vw,3rem)] leading-[0.92] text-[#333333]"
      >
        Inside every <span className="text-[#C83E00]">phase</span>
      </h2>

      {/* Swipeable phase selector pills */}
      <div className="mt-5 -mx-5 px-5 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max pb-2">
          {processData.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => onChange(index)}
                aria-pressed={isActive}
                className={`min-h-[44px] px-4 rounded-full text-xs font-semibold uppercase tracking-[0.1em] border transition-colors ${
                  isActive
                    ? 'bg-[#FF5400] border-[#FF5400] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#171717]/[0.12] text-[#333333]'
                }`}
              >
                {step.number} · {step.phase}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active phase detail card */}
      <article className="mt-4 rounded-3xl bg-[#FFFFFF] border border-[#171717]/[0.12] p-5 space-y-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="font-nichrome text-2xl text-[#FF5400] leading-none">
              {activeStep.number}
            </span>
            <span className="rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
              {activeStep.phase}
            </span>
            <span className="rounded-full bg-[#F0E3DA] px-2.5 py-1 text-xs font-medium text-[#333333]">
              {activeStep.duration}
            </span>
          </div>
          <h3 className="font-nichrome uppercase text-2xl leading-[1] text-[#333333]">
            {activeStep.title}
          </h3>
          <p className="mt-2 font-montreal text-sm leading-relaxed text-[#333333]/80">
            {activeStep.summary}
          </p>
        </div>

        {/* Deep dive block */}
        <div className="rounded-2xl bg-[#F0E3DA] border border-[#FF5400]/20 p-4">
          <span className="inline-flex items-center rounded-full bg-[#333333] px-2.5 py-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
            Deep dive
          </span>
          <h4 className="mt-2.5 font-montreal font-semibold text-base text-[#333333]">
            {activeStep.deepDiveDetails.heading}
          </h4>
          <p className="mt-1.5 font-montreal text-sm leading-relaxed text-[#333333]/80">
            {activeStep.deepDiveDetails.body}
          </p>
        </div>

        {/* Key activities */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C524B] mb-2">
            Key activities
          </p>
          <ul className="divide-y divide-[#333333]/10">
            {activeStep.keyActivities.map((activity) => (
              <li key={activity} className="py-2.5 flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF5400] shrink-0" />
                <p className="font-montreal text-sm text-[#333333]/85 leading-snug">{activity}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C524B] mb-2">
            <Wrench size={13} aria-hidden="true" />
            Tools
          </p>
          <ul className="flex flex-wrap gap-2">
            {activeStep.deepDiveDetails.toolsUsed.map((tool) => (
              <li
                key={tool}
                className="rounded-full bg-[#F8EEE8] border border-[#171717]/[0.12] px-3 py-1.5 text-xs font-medium text-[#333333]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>

        {/* Deliverables */}
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C524B] mb-2">
            <FileText size={13} aria-hidden="true" />
            Guaranteed documents
          </p>
          <ul className="space-y-2">
            {activeStep.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-[#F8EEE8] border border-[#171717]/[0.12] px-3.5 py-2.5 text-sm font-medium text-[#333333]"
              >
                <CheckCircle2 size={16} className="text-[#C83E00] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Touch-friendly Prev / Next */}
        <nav className="pt-3 border-t border-[#171717]/[0.12] flex items-center justify-between gap-2" aria-label="Phase navigation">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={isFirst}
            className="min-h-[44px] px-3 inline-flex items-center gap-2 rounded-full bg-[#333333] text-[#FFFFFF] text-xs font-medium disabled:opacity-35"
          >
            <ArrowLeft size={15} />
            Prev
          </button>

          <span className="font-nichrome text-lg text-[#333333]">
            {activeStep.number} / {String(total).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => go(1)}
            disabled={isLast}
            className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-full bg-[#FF5400] text-[#FFFFFF] text-xs font-medium disabled:opacity-35"
          >
            Next
            <ArrowRight size={15} />
          </button>
        </nav>
      </article>
    </section>
  );
}
