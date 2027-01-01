'use client';

import React from 'react';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { STUDIO_EMAIL } from '@/data/agency';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading-mobile"
      className="w-full bg-[#F8EEE8] px-4 py-10"
    >
      <div className="relative overflow-hidden rounded-3xl bg-[#171717] px-6 py-14 text-center shadow-[0_18px_40px_-16px_rgba(23,23,23,0.3)]">
        <div className="relative z-10 flex flex-col items-center">
          <h2
            id="final-cta-heading-mobile"
            className="font-nichrome font-bold uppercase text-[#FFFFFF] text-[clamp(2.1rem,10vw,3rem)] leading-[0.98] tracking-[-0.02em] m-0"
          >
            Have a project in mind?
            <span className="block text-[#FF5400] mt-1">Let&rsquo;s talk.</span>
          </h2>

          <p className="mt-4 max-w-sm font-montreal text-sm text-white/75 leading-relaxed m-0">
            Custom websites, mobile apps, and practical AI automations built to last.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3">
            <MagneticCta
              href="/start-project"
              label="Start a project"
              className="w-full justify-center !bg-[#FFFFFF] !text-[#171717]"
            />

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-white/25 bg-transparent px-5 font-montreal text-sm font-medium text-[#FFFFFF]"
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
