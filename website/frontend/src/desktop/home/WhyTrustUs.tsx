'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Gauge, Cpu, Users } from 'lucide-react';

const TRUST_CARDS = [
  {
    index: '01',
    title: 'Built From Scratch',
    description:
      'Custom-engineered around your goals, never generic templates or bloated themes.',
    icon: Code2,
  },
  {
    index: '02',
    title: 'Rock-Solid Speed & Code',
    description:
      'Strict TypeScript, lean bundles, and sub-second loads built to scale.',
    icon: Gauge,
  },
  {
    index: '03',
    title: 'Smart Workflow Automation',
    description:
      'Automation integrated only where it cuts real manual work across your workflows.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Direct Founder Access',
    description:
      'Work directly with the builders shipping your product, with no middle layers.',
    icon: Users,
  },
];

export function DesktopWhyTrustUs() {
  const rootRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-[#171717] text-[#F8EEE8] py-20 px-8"
    >
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#FF5400]/[0.12] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] grid grid-cols-12 gap-12 items-start">
        {/* Left sticky column */}
        <div className="col-span-5 sticky top-28 space-y-6">
          <h2 className="font-nichrome text-6xl lg:text-7xl uppercase tracking-tight leading-[0.92] text-[#F8EEE8]">
            <span className="text-[#F8EEE8]">Why Clients</span>{' '}
            <span className="text-[#FF5400]">Trust Us</span>
          </h2>
          <p className="max-w-sm text-base text-[#F0E3DA]/70 leading-relaxed">
            Clear scope, direct communication, and code you own outright from day one.
          </p>
          <div className="pt-2">
            <Link
              href="/start-project"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FF5400] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors duration-200 hover:bg-white"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right editorial rows */}
        <div className="col-span-7 divide-y divide-white/10 border-y border-white/10">
          {TRUST_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.index}
                style={{
                  transitionDelay: visible ? `${idx * 75}ms` : '0ms',
                }}
                className={`group flex items-center justify-between gap-6 py-7 px-4 -mx-4 rounded-2xl transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.04] ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="space-y-1.5 max-w-xl">
                  <h3 className="font-nichrome text-3xl uppercase tracking-tight leading-none text-[#F8EEE8] transition-colors duration-300 group-hover:text-[#FF5400]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#F0E3DA]/70 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-[#FF5400] transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#171717]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
