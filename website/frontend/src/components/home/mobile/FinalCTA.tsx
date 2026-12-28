'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/components/home/home.module.css';

export function FinalCTA() {
  return (
    <section
      aria-label="Start a project"
      className="w-full bg-[#F8EEE8] px-4 py-20"
    >
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-7 text-center">
        <p className={styles.eyebrow}>Next Step</p>

        <h2 className={`${styles.displayHero} text-[#333333]`}>
          Okay, that&rsquo;s enough website.{' '}
          <span className="text-[#C83E00]">Let&rsquo;s talk.</span>
        </h2>

        <p className="max-w-sm text-[15px] leading-relaxed text-[#333333]/80">
          Tell us about your product, your timeline, or what you want to build. We&rsquo;ll get
          back to you with honest feedback within 24 hours.
        </p>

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
