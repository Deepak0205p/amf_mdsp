'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PRINCIPLES = [
  {
    num: '01',
    title: 'Relentless Focus',
    detail: 'Tight senior teams with zero handoff bloat—every pixel and endpoint gets direct ownership.',
  },
  {
    num: '02',
    title: 'Clean Architecture',
    detail: 'Bespoke, typed codebases engineered from scratch for maintainability and long-term velocity.',
  },
  {
    num: '03',
    title: 'Sub-Second Speed',
    detail: 'Edge-first rendering, lean bundles, and 60fps motion tuned from line zero to deployment.',
  },
] as const;

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(section.querySelectorAll<HTMLElement>('.about-reveal'));

    if (reduced) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About Amber Flow"
      className="relative w-full overflow-hidden bg-[#F8EEE8] px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Bold editorial statement */}
        <div className="lg:col-span-6">
          <p className={`${styles.eyebrow} about-reveal mb-5 text-[#5C524B]`}>
            A bit about us
          </p>

          <h2 className="about-reveal font-nichrome text-[clamp(3.25rem,6.2vw,5.5rem)] uppercase leading-[0.9] tracking-normal text-[#171717]">
            Small Team.
            <span className="block text-[#C83E00]">Sharp Code.</span>
          </h2>

          <p className="about-reveal mt-6 max-w-lg text-lg leading-relaxed text-[#333333]">
            No layers of account managers, no recycled templates—just senior engineers and
            designers shipping fast digital products end to end.
          </p>

          <div className="about-reveal mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white/75 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#FF5400]" aria-hidden="true" />
              India · Global Clients
            </span>
            <span className="inline-flex items-center rounded-full border border-[#171717]/15 bg-white/75 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#5C524B]">
              Web · Mobile · AI
            </span>
          </div>
        </div>

        {/* Right: Interactive studio principles stack */}
        <div
          className="about-reveal flex flex-col gap-3.5 lg:col-span-6"
          onMouseLeave={() => setActiveIdx(null)}
        >
          {PRINCIPLES.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.num}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                onClick={() => setActiveIdx((prev) => (prev === idx ? null : idx))}
                aria-expanded={isActive}
                className={`group relative w-full overflow-hidden rounded-2xl border p-6 text-left transition-[background-color,border-color,color,box-shadow,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? '-translate-y-0.5 border-[#FF5400]/35 bg-[#FAE3E2] text-[#171717] shadow-[0_14px_32px_-14px_rgba(255,84,0,0.22)]'
                    : 'border-[#171717]/10 bg-white/80 text-[#333333] shadow-[0_2px_10px_-6px_rgba(23,23,23,0.06)]'
                }`}
              >
                {/* Left interactive accent bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#FF5400] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                    isActive ? 'scale-y-100 opacity-100' : 'scale-y-[0.22] opacity-45'
                  }`}
                />

                <div className="flex items-center justify-between gap-4 pl-2">
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold leading-none tracking-widest transition-colors duration-300 ${
                        isActive ? 'text-[#C83E00]' : 'text-[#5C524B]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-nichrome text-2xl uppercase leading-none tracking-normal sm:text-3xl">
                      {item.title}
                    </span>
                  </div>

                  {/* Interactive + / × affordance */}
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'rotate-45 border-[#FF5400] bg-[#FF5400] text-white'
                        : 'border-[#171717]/12 bg-[#F8EEE8] text-[#5C524B]'
                    }`}
                  >
                    +
                  </span>
                </div>

                <div
                  className={`grid pl-2 transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm leading-relaxed text-[#4A433E]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
