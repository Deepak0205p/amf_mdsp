'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from '@/common/styles/home.module.css';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architecture & Strategy',
    description:
      'Technical discovery, system blueprints, and clean UI design tokens before a single line of app code is written.',
    time: 'Week 1',
    deliverable: 'Spec & Design Tokens',
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description:
      'High-fidelity interactive prototypes, fluid motion timings, and a modular component system in Figma.',
    time: 'Week 2',
    deliverable: 'Clickable Prototype',
  },
  {
    step: '03',
    title: 'Full-Stack Engineering',
    description:
      'Next.js App Router, AI agent workflows, sub-100ms API endpoints, and automated QA on live staging.',
    time: 'Week 3–4',
    deliverable: 'Live Staging App',
  },
  {
    step: '04',
    title: 'Launch & Optimization',
    description:
      'Global edge CDN deployment, Core Web Vitals tuning, and 30 days of dedicated post-launch support.',
    time: 'Week 5',
    deliverable: 'Production + 30d Care',
  },
] as const;

export function ProcessTimeline() {
  const rootRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = PROCESS_STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      ref={rootRef}
      aria-label="Our process"
      className="w-full select-none border-t border-[#171717]/[0.12] bg-[#FFFFFF] py-20"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left sticky column: Heading + live active sprint preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className={`${styles.eyebrow} mb-3 text-[#C83E00]`}>Our Method</p>
          <h2 className={`${styles.displaySection} text-[#171717]`}>
            From Blueprint To Deployment
          </h2>

          {/* Live interactive sprint preview box */}
          <div className="mt-8 rounded-3xl border border-[#171717]/[0.1] bg-[#F8EEE8] p-7">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#C83E00]">
                Phase {current.step} · {current.time}
              </span>
              <span className="rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                {current.deliverable}
              </span>
            </div>

            <h3 className="mt-5 font-nichrome text-3xl uppercase leading-none text-[#171717]">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4A433E]">
              {current.description}
            </p>

            {/* Progress bar */}
            <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[#171717]/10">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#FF5400_0%,#C83E00_100%)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right column: Vertical connected step list */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-6 bottom-6 hidden w-[2px] bg-[#171717]/10 sm:block"
          />

          <div className="flex flex-col gap-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    transitionDelay: visible ? `${idx * 70}ms` : '0ms',
                  }}
                  className={`group relative flex w-full items-start gap-5 rounded-2xl border p-6 text-left transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  } ${
                    isActive
                      ? 'border-[#FF5400]/45 bg-[#FAE3E2]/65 shadow-[0_14px_34px_-16px_rgba(200,62,0,0.2)]'
                      : 'border-[#171717]/[0.1] bg-[#F8EEE8]/55 hover:border-[#FF5400]/30 hover:bg-[#F8EEE8]'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold tabular-nums transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-[#FF5400] bg-[#FF5400] text-white shadow-[0_6px_18px_-4px_rgba(255,84,0,0.45)]'
                        : 'border-[#171717]/15 bg-white text-[#5C524B]'
                    }`}
                  >
                    {item.step}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-nichrome text-2xl uppercase leading-none text-[#171717] sm:text-3xl">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#171717] text-white'
                            : 'bg-white text-[#5C524B]'
                        }`}
                      >
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A433E]">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
