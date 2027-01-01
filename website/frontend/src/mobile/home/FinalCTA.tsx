'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

export function FinalCTA() {
  return (
    <section
      aria-label="Start a project"
      className="relative w-full overflow-hidden border-t border-[#171717]/[0.1] bg-[#F8EEE8] px-4 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(255, 84, 0, 0.13) 0%, rgba(250, 227, 226, 0.7) 50%, transparent 82%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(rgba(51, 51, 51, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          WebkitMaskImage: 'radial-gradient(70% 70% at 50% 50%, #000 10%, transparent 100%)',
          maskImage: 'radial-gradient(70% 70% at 50% 50%, #000 10%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col items-center gap-7 text-center">
        <h2 className={`${styles.displayHero} text-[#333333]`}>
          Okay, that&rsquo;s enough website.{' '}
          <span className="text-[#C83E00]">Let&rsquo;s talk.</span>
        </h2>

        <div className="flex w-full max-w-xs flex-col items-center gap-4">
          <Link
            href="/start-project"
            aria-label="Start a project with Amber Flow"
            className="flex min-h-[56px] w-full items-center justify-between rounded-full bg-[#FF5400] py-2 pl-7 pr-2 text-base font-bold text-[#FFFFFF] shadow-[0_12px_28px_rgba(255,84,0,0.28)] active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#F0E3DA]">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>

          <a
            href="mailto:hello@amberflow.space"
            className={`${styles.pillBase} inline-flex min-h-[44px] items-center border border-[rgba(51,51,51,0.25)] text-[#333333] active:border-[#FF5400] active:text-[#C83E00]`}
          >
            hello@amberflow.space
          </a>
        </div>
      </div>
    </section>
  );
}
