'use client';

import React from 'react';
import styles from '@/components/home/home.module.css';

export function StatementSection() {
  const statementText =
    'We believe high-impact engineering needs absolute focus. That is why we keep our team tight and our technical standards relentless, so every digital product gets our undivided attention and sub-second precision from line zero to global deployment.';

  return (
    <section
      aria-label="About Amber Flow"
      className="relative flex w-full flex-col items-center bg-[#F8EEE8] px-4 py-10"
    >
      <div className="mx-auto w-full max-w-lg text-center">
        <p className={`${styles.eyebrow} mb-5 text-[#333333]/70`}>A bit about us</p>

        <p className="text-[clamp(1.65rem,7.2vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#333333]">
          {statementText}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <span className={`${styles.pillBase} ${styles.pillOrange} !text-xs`}>
            Relentless Focus
          </span>
          <span className={`${styles.pillBase} ${styles.pillOrange} !text-xs`}>
            Clean Architecture
          </span>
          <span className={`${styles.pillBase} ${styles.pillOrange} !text-xs`}>
            No Mediocre Code
          </span>
        </div>
      </div>
    </section>
  );
}
