'use client';

import React from 'react';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { STUDIO_EMAIL } from '@/data/agency';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="w-full bg-[#F8EEE8] px-6 sm:px-10 py-14 sm:py-20"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-[#171717] px-8 py-20 sm:px-14 sm:py-24 text-center shadow-[0_24px_60px_-20px_rgba(23,23,23,0.35)]">
        {/* Subtle decorative orbit ring */}
        <svg
          viewBox="0 0 800 400"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
          fill="none"
        >
          <circle cx="400" cy="200" r="240" stroke="#FF5400" strokeWidth="1.5" strokeDasharray="4 10" />
          <circle cx="400" cy="200" r="340" stroke="#F8EEE8" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[960px] flex flex-col items-center">
          <h2
            id="final-cta-heading"
            className="font-nichrome font-bold uppercase text-[#FFFFFF] text-[clamp(2.6rem,6.5vw,5.4rem)] leading-[0.98] tracking-[-0.025em] m-0"
          >
            Have a project in mind?
            <span className="block text-[#FF5400] mt-1">Let&rsquo;s talk.</span>
          </h2>

          <p className="mt-6 max-w-xl font-montreal text-base sm:text-[17px] text-white/75 leading-relaxed m-0">
            Custom websites, mobile apps, and practical AI automations — scoped clearly and built to last.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticCta
              href="/start-project"
              label="Start a project"
              className="!bg-[#FFFFFF] !text-[#171717] hover:!bg-[#C83E00] hover:!text-[#FFFFFF] h-14 pl-7 pr-2 text-[16px]"
            />

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white/25 bg-transparent px-7 font-montreal text-[16px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFFFFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5400] focus-visible:outline-offset-4"
            >
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
