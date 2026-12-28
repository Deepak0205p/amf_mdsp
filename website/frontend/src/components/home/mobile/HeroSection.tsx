'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ThreeHeroCanvas from '@/components/home/mobile/ThreeHeroCanvas';
import styles from '@/components/home/home.module.css';

const MARQUEE_PHRASES = [
  'AMBER FLOW',
  'SUB-SECOND PERFORMANCE',
  'NO TEMPLATES',
  'AI AUTOMATION',
  'CLEAN CODE ONLY',
];

export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex w-full flex-col overflow-hidden bg-[linear-gradient(180deg,#FAE3E2_0%,#FAE3E2_62%,#F8EEE8_100%)] pt-14"
    >
      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-4">
        {/* Compact pill row above headline for clean mobile readability */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
          <span className={`${styles.pillBase} ${styles.pillBlack} !text-xs`}>
            Independent Studio
          </span>
          <span className={`${styles.pillBase} ${styles.pillBlack} !text-xs`}>
            Engineering &amp; AI
          </span>
          <span className={`${styles.pillBase} ${styles.pillBlack} !text-xs`}>
            Sub-Second Precision
          </span>
        </div>

        {/* Display headline */}
        <h1
          className={`${styles.displayHero} text-center leading-[0.94]`}
          aria-label="We engineer digital speed that matters"
        >
          <span aria-hidden="true" className="block text-[#C83E00]">WE ENGINEER</span>
          <span aria-hidden="true" className="block text-[#C83E00]">DIGITAL SPEED</span>
          <span aria-hidden="true" className="block text-[#171717]">THAT MATTERS</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 max-w-md text-center text-[15px] leading-relaxed text-[#333333]">
          Independent digital engineering studio based in India. We design and build fast custom
          websites, mobile applications, and practical AI automations for ambitious brands
          worldwide.
        </p>

        {/* Touch-friendly stacked CTAs */}
        <div className="mt-7 flex w-full max-w-xs flex-col gap-3">
          <Link
            href="/contact"
            className="flex min-h-[48px] w-full items-center justify-between rounded-full bg-[#171717] py-1.5 pl-6 pr-1.5 text-sm font-medium text-white transition-colors duration-180 hover:bg-[#C83E00] active:scale-[0.98]"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
          <Link
            href="/services"
            className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#171717]/[0.24] bg-[#FFFFFF] px-6 text-sm font-medium text-[#171717] hover:border-[#C83E00]"
          >
            Explore Services
          </Link>
        </div>
      </div>

      {/* Compact mobile particle band */}
      <div className={`${styles.heroBand} z-10 mt-10 !min-h-[220px]`}>
        <div className={`${styles.bandBlob} ${styles.blobOne}`} aria-hidden="true" />
        <div className={`${styles.bandBlob} ${styles.blobTwo}`} aria-hidden="true" />
        <ThreeHeroCanvas />
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-5">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#5C524B]">
            Interactive · Particle Field
          </p>
        </div>
      </div>

      {/* Flat horizontal orange ticker strip (lighter than SVG textPath on mobile) */}
      <div className="relative z-10 -mt-3 w-full overflow-x-auto bg-[#FF5400] py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max items-center gap-5 px-4">
          {MARQUEE_PHRASES.map((phrase) => (
            <span
              key={phrase}
              className={`${styles.ribbonText} flex items-center gap-5 whitespace-nowrap text-sm font-semibold tracking-wider text-[#171717]`}
            >
              <span>{phrase}</span>
              <span className="opacity-75" aria-hidden="true">
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
