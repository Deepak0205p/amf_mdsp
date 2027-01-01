'use client';

import React, { useEffect, useRef, useState } from 'react';
import { agencyData } from '@/data/agency';
import styles from '@/common/styles/about.module.css';

const PILLARS = [
  {
    title: 'Relentless Focus',
    detail: 'Small senior pods working on one product at a time—no context-switching bloat.',
  },
  {
    title: 'Clean Architecture',
    detail: 'Strict TypeScript, modular components, and maintainable code you own 100%.',
  },
  {
    title: 'Direct Ownership',
    detail: 'Founding engineers stay hands-on from first blueprint to global edge launch.',
  },
] as const;

export function AboutStatementDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About statement"
      className="relative w-full overflow-hidden bg-[#171717] px-10 py-20 text-[#F8EEE8]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#FF5400]/[0.14] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-12 items-start gap-12">
        <div className="col-span-7 space-y-6">
          <p className={`${styles.eyebrow} text-[#FF5400]`}>Studio Manifesto</p>
          <p
            className={`font-nichrome text-4xl uppercase leading-[1.02] tracking-tight transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:text-5xl ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ color: '#F8EEE8' }}
          >
            {agencyData.description}
          </p>
        </div>

        <div className="col-span-5 divide-y divide-white/10 border-y border-white/10">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              style={{
                transitionDelay: visible ? `${idx * 80}ms` : '0ms',
              }}
              className={`py-5 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <h3 className="font-nichrome text-2xl uppercase tracking-tight text-[#FF5400]">
                {pillar.title}
              </h3>
              <p
                className="mt-1.5 text-sm leading-relaxed"
                style={{ color: 'rgba(240, 227, 218, 0.78)' }}
              >
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
