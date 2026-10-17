'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HeroSpotlightCard } from '@/components/ui/hero-spotlight';

const values = [
  {
    number: '01',
    title: 'BUILT FROM SCRATCH',
    description: 'No recycled WordPress themes or generic templates. Every single screen is hand-crafted to reflect your brand identity and serve your commercial objectives.',
  },
  {
    number: '02',
    title: 'ROCK-SOLID SPEED & CODE',
    description: 'Sub-second page loading, clean modern code, and fully responsive layouts that perform seamlessly across all mobile handsets, tablets, and desktops.',
  },
  {
    number: '03',
    title: 'PRACTICAL AI AUTOMATION',
    description: 'Real-world AI tools and custom workflow automations that eliminate repetitive manual work and save your operations team hours each week.',
  },
  {
    number: '04',
    title: 'DIRECT FOUNDER ACCESS',
    description: 'Work directly with the technical founders executing your build. Regular milestone updates, transparent timelines, and prompt communication—zero agency runarounds.',
  },
];

export function WhyUsSection() {
  return (
    <section className="py-12 md:py-16 bg-[#08090b] border-t border-[#24262d] relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="mb-8">
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            WHY CLIENTS TRUST US
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, idx) => (
            <HeroSpotlightCard
              key={item.title}
              className="p-8 flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#71717a] block mb-4">
                  CORE PRINCIPLE // {item.number}
                </span>
                <h3 className="heading-3 uppercase text-[#fafafa] mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="body-sm text-[#a1a1aa]">
                  {item.description}
                </p>
              </div>
            </HeroSpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
