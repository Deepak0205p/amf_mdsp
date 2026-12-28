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
      'Strict TypeScript, lean bundles, and sub-second page loads that hold up as your traffic grows.',
    icon: Gauge,
  },
  {
    index: '03',
    title: 'Practical AI Automation',
    description:
      'AI integrated where it removes real manual work—support agents, lead routing, and workflows.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Direct Founder Access',
    description:
      'Work directly with the engineers and designers shipping your product.',
    icon: Users,
  },
];

export function MobileWhyTrustUs() {
  return (
    <section className="bg-[#F8EEE8] text-[#333333] py-14 px-5 border-t border-[#171717]/[0.12]">
      <div className="space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
            Why Amber Flow
          </span>
          <h2 className="font-nichrome text-4xl uppercase tracking-tight leading-[0.95]">
            Why Clients Trust Us
          </h2>
        </div>

        <div className="space-y-3.5">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.index}
                className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-[#5C524B]">{card.index}</span>
                </div>
                <h3 className="font-nichrome text-2xl uppercase tracking-tight text-[#333333]">
                  {card.title}
                </h3>
                <p className="text-xs text-[#333333]/75 leading-relaxed">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
