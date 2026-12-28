'use client';

import React from 'react';
import { Code2, Gauge, Cpu, Users } from 'lucide-react';

const TRUST_CARDS = [
  {
    index: '01',
    title: 'Built From Scratch',
    description:
      'Every product is engineered cleanly around your business goals—never recycled templates or bloated themes.',
    icon: Code2,
  },
  {
    index: '02',
    title: 'Rock-Solid Speed & Code',
    description:
      'Strict TypeScript, lean bundles, and sub-second page loads that hold up as your traffic and team grow.',
    icon: Gauge,
  },
  {
    index: '03',
    title: 'Practical AI Automation',
    description:
      'We integrate AI only where it removes real manual work—support agents, lead routing, and internal workflows.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Direct Founder Access',
    description:
      'You work directly with the engineers and designers shipping your product. No account-manager telephone.',
    icon: Users,
  },
];

export function DesktopWhyTrustUs() {
  return (
    <section className="bg-[#F8EEE8] text-[#333333] py-24 px-8 border-t border-[#171717]/[0.12]">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-end justify-between gap-8 mb-14">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Why Amber Flow
            </span>
            <h2 className="font-nichrome text-6xl lg:text-7xl uppercase tracking-tight leading-[0.95]">
              Why Clients Trust Us
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#333333]/75 leading-relaxed">
            Clear scope, direct communication, and code you own outright from day one.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.index}
                className="group rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-7 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:border-[#FF5400]/50 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#5C524B]">{card.index}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="space-y-2.5 mt-8">
                  <h3 className="font-nichrome text-2xl uppercase tracking-tight text-[#333333]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#333333]/75 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
