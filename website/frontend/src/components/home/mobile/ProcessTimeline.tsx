'use client';

import React from 'react';
import styles from '@/components/home/home.module.css';

const processSteps = [
  {
    step: '01',
    title: 'ARCHITECTURE & STRATEGY',
    description:
      'Deep dive technical discovery, system architecture blueprints, and clean UI design tokens definition.',
    time: 'Week 1',
  },
  {
    step: '02',
    title: 'DESIGN & COMPONENT PROTOTYPING',
    description:
      'Building interactive high-fidelity prototypes, fluid animation timings, and visual design systems in Figma.',
    time: 'Week 2',
  },
  {
    step: '03',
    title: 'FULL-STACK ENGINEERING',
    description:
      'Next.js App Router integration, AI agent workflows setup, sub-100ms API endpoints, and QA testing.',
    time: 'Week 3–4',
  },
  {
    step: '04',
    title: 'LAUNCH & OPTIMIZATION',
    description:
      'Global CDN deployment, Core Web Vitals audit, speed optimization, and 30-day post-launch support.',
    time: 'Week 5',
  },
];

export function ProcessTimeline() {
  return (
    <section aria-label="Our process" className="w-full bg-[#F8EEE8] px-4 py-16">
      <div className="mx-auto w-full max-w-lg">
        <div className="text-center">
          <p className={`${styles.eyebrow} text-[#333333]/75`}>Our Method</p>
          <h2 className={`${styles.displaySection} mt-3 text-[#333333]`}>
            From Blueprint To Deployment
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3.5">
          {processSteps.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-2xl font-black tabular-nums text-[#C83E00]">
                  {item.step}
                </span>
                <span className={`${styles.pillBase} ${styles.pillBlack} !text-xs`}>
                  {item.time}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold leading-snug text-[#333333]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
