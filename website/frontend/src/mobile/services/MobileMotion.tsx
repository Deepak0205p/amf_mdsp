'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { STUDIO_EMAIL } from '@/data/agency';

export const MOBILE_SPRING_EASE = [0.22, 1, 0.36, 1] as const;

interface MobileRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MobileReveal({ children, delay = 0, className }: MobileRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReduced ? 0.18 : 0.42,
        delay: prefersReduced ? 0 : delay,
        ease: MOBILE_SPRING_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Section eyebrow: mono index marker + label + hairline.
 * Shared editorial rhythm across all mobile pages.
 */
export function MobileSectionMark({
  index,
  label,
  meta,
}: {
  index: string;
  label: string;
  meta?: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#C83E00] tabular-nums">
        {index}
      </span>
      <span className="h-px flex-1 bg-[#171717]/[0.14]" aria-hidden="true" />
      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
        {label}
      </span>
      {meta ? (
        <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#5C524B] tabular-nums">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

export function MobilePreFooterCta() {
  return (
    <section className="px-4 pb-10 pt-4 sm:px-6">
      <MobileReveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#171717] px-6 pb-7 pt-6 text-[#FFFFFF] shadow-[0_18px_44px_-16px_rgba(23,23,23,0.5)]">
          {/* Corner index mark — editorial print detail */}
          <span
            aria-hidden="true"
            className="absolute right-5 top-4 font-mono text-[10px] font-medium tracking-[0.2em] text-white/35"
          >
            AF—24
          </span>

          <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#FF5400] mb-3">
            Next step
          </span>
          <h2 className="font-nichrome text-[clamp(2.15rem,10vw,2.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FFFFFF] m-0 [text-wrap:balance]">
            Have a project
            <span className="block text-[#FF5400]">in mind?</span>
          </h2>
          <p className="mt-3 max-w-[30ch] font-montreal text-[14px] leading-relaxed text-white/70 m-0">
            Tell us what you are building — we reply within 24 business hours with clear next steps.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/start-project"
              className="af-shine inline-flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#FFFFFF] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <span>Start a Project</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </span>
            </Link>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/[0.16] px-5 font-montreal text-[13px] font-medium tracking-[0.01em] text-white/80 active:scale-[0.97] active:bg-white/[0.06] active:text-[#FFFFFF] transition-all duration-150 ease-out"
            >
              <Mail className="h-4 w-4 text-[#FF5400]" aria-hidden="true" />
              <span>{STUDIO_EMAIL}</span>
            </a>
          </div>
        </div>
      </MobileReveal>
    </section>
  );
}
