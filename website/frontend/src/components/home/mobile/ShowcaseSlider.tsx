'use client';

import React from 'react';
import styles from '@/components/home/home.module.css';

const PHRASES = [
  'MODERN SAAS PLATFORM',
  'REALTIME AI AUTOMATION',
  'FINTECH MOBILE SUITE',
  'HIGH-VOLUME E-COMMERCE',
  'CREATIVE STUDIO WEB',
];

export function ShowcaseSlider() {
  return (
    <section
      aria-label="What we build"
      className="w-full border-y border-[#171717]/[0.12] bg-[#F8EEE8] py-4"
    >
      <h2 className="sr-only">Our work in motion</h2>
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max items-center gap-4 px-4">
          {PHRASES.map((phrase) => (
            <span key={phrase} className="flex items-center gap-4 whitespace-nowrap">
              <span className={`${styles.displaySmall} text-[#333333]`}>{phrase}</span>
              <span className="text-[#C83E00]" aria-hidden="true">
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
