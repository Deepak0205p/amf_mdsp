'use client';

import React from 'react';
import { processData } from '@/data/process';
import { Search, Compass, PenTool, Code, Rocket, type LucideIcon } from 'lucide-react';

const stepIcons: LucideIcon[] = [Search, Compass, PenTool, Code, Rocket];

export function WindingTimeline() {
  return (
    <section className="px-5 py-12 bg-[#FFFFFF]" aria-labelledby="timeline-heading-mobile">
      <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]">
        Step by step
      </span>
      <h2
        id="timeline-heading-mobile"
        className="mt-3 font-nichrome uppercase text-[clamp(2rem,10vw,3rem)] leading-[0.92] text-[#333333]"
      >
        Every step, <span className="text-[#C83E00]">in order</span>
      </h2>
      <p className="mt-2 font-montreal text-sm leading-relaxed text-[#333333]/75">
        Five phases, from discovery to ongoing support — with the scope, deliverables and timeline for each.
      </p>

      {/* Vertical card timeline */}
      <ol className="relative mt-8 pl-7 space-y-5 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[3px] before:rounded-full before:bg-[#FF5400]/25">
        {processData.map((step, index) => {
          const Icon = stepIcons[index] ?? Search;
          return (
            <li key={step.number} className="relative">
              <span
                className="absolute -left-7 top-4 w-8 h-8 rounded-full bg-[#FF5400] text-[#FFFFFF] flex items-center justify-center shadow-sm"
                aria-hidden="true"
              >
                <Icon size={15} strokeWidth={2.25} />
              </span>

              <article className="rounded-2xl bg-[#F8EEE8] border border-[#171717]/[0.12] p-4">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-nichrome text-xl text-[#C83E00] leading-none">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#333333] px-2.5 py-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FFFFFF]">
                    {step.phase}
                  </span>
                  <span className="rounded-full bg-[#F0E3DA] px-2.5 py-0.5 text-xs font-medium text-[#333333]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-nichrome uppercase text-xl leading-[1.05] text-[#333333]">
                  {step.title}
                </h3>

                <p className="mt-2 rounded-xl bg-[#F0E3DA] border border-[#FF5400]/20 px-3.5 py-2.5 font-montreal text-sm leading-relaxed text-[#333333]/85">
                  {step.description}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
