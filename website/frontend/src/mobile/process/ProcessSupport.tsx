'use client';

import React from 'react';
import Link from 'next/link';
import { processData } from '@/data/process';
import { ArrowUpRight } from 'lucide-react';

export function ProcessSupport() {
  return (
    <div className="contents">
      {/* Timeline at a glance — stacked cards */}
      <section className="px-5 py-12 bg-[#F8EEE8]" aria-labelledby="timeline-glance-heading-mobile">
        <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]">
          At a glance
        </span>
        <h2
          id="timeline-glance-heading-mobile"
          className="mt-3 font-nichrome uppercase text-[clamp(2rem,10vw,3rem)] leading-[0.92] text-[#333333]"
        >
          The whole <span className="text-[#C83E00]">timeline</span>
        </h2>
        <p className="mt-2 font-montreal text-sm leading-relaxed text-[#333333]/75">
          Number, phase, scope and duration for every step in order.
        </p>

        <ol className="mt-6 space-y-3">
          {processData.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.12] p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-nichrome text-xl text-[#C83E00] leading-none">
                    {step.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#333333]/65">
                    {step.phase}
                  </span>
                </div>
                <span className="rounded-full bg-[#F0E3DA] px-2.5 py-1 text-xs font-medium text-[#333333]">
                  {step.duration}
                </span>
              </div>
              <h3 className="font-montreal font-semibold text-base text-[#333333]">
                {step.title}
              </h3>
              <p className="mt-1 font-montreal text-sm leading-relaxed text-[#333333]/75">
                {step.summary}
              </p>
            </li>
          ))}
        </ol>

        <Link
          href="/process/detail"
          className="mt-6 w-full min-h-[48px] inline-flex items-center justify-between rounded-full bg-[#333333] pl-5 pr-2 py-2 text-sm font-medium text-[#FFFFFF] active:scale-[0.99] transition-transform"
        >
          <span>Open the breakdown</span>
          <span className="w-9 h-9 rounded-full bg-[#FF5400] flex items-center justify-center shrink-0">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </section>

      {/* Deliverables — horizontal swipe or vertical stack */}
      <section className="px-5 py-12 bg-[#FFFFFF]" aria-labelledby="deliverables-heading-mobile">
        <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]">
          Deliverables
        </span>
        <h2
          id="deliverables-heading-mobile"
          className="mt-3 font-nichrome uppercase text-[clamp(2rem,10vw,3rem)] leading-[0.92] text-[#333333]"
        >
          What you <span className="text-[#C83E00]">get</span>
        </h2>

        <div className="mt-6 space-y-4">
          {processData.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl bg-[#F8EEE8] border border-[#171717]/[0.12] p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-nichrome text-xl text-[#C83E00] leading-none">
                    {step.number}
                  </span>
                  <span className="font-montreal font-semibold text-sm uppercase tracking-[0.08em] text-[#333333]">
                    {step.phase}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#333333]/65">
                  {step.duration}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {step.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-[#FFFFFF] border border-[#FF5400]/35 px-3 py-1.5 text-xs font-medium text-[#333333]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Statement block */}
      <section className="px-5 py-12 bg-[#F8EEE8]" aria-labelledby="blueprint-heading-mobile">
        <div className="rounded-3xl bg-[#F0E3DA] border border-[#FF5400]/20 p-6">
          <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]">
            Full breakdown
          </span>
          <h2
            id="blueprint-heading-mobile"
            className="mt-4 font-nichrome uppercase text-[clamp(1.85rem,9vw,2.6rem)] leading-[0.95] text-[#333333]"
          >
            Interactive Process Blueprint
          </h2>
          <p className="mt-3 font-montreal text-sm leading-relaxed text-[#333333]/80">
            Open any phase to read the deep-dive notes, tools, key activities and guaranteed documents.
          </p>
          <Link
            href="/process/detail"
            className="mt-6 w-full min-h-[48px] inline-flex items-center justify-between rounded-full bg-[#333333] pl-5 pr-2 py-2 text-sm font-medium text-[#FFFFFF]"
          >
            <span>Explore every phase</span>
            <span className="w-9 h-9 rounded-full bg-[#FF5400] flex items-center justify-center shrink-0">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
