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

export function MobilePreFooterCta() {
  return (
    <section className="px-4 py-8">
      <MobileReveal>
        <div className="rounded-3xl bg-[#171717] p-6 text-[#FFFFFF] shadow-[0_18px_40px_-16px_rgba(23,23,23,0.45)]">
          <span className="block font-nichrome text-xs font-bold uppercase tracking-[0.16em] text-[#FF5400] mb-2">
            Start a Conversation
          </span>
          <h2 className="font-nichrome text-[clamp(2rem,9vw,2.6rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#FFFFFF] m-0 [text-wrap:balance]">
            Have a project in mind?
            <span className="block text-[#FF5400]">Let&rsquo;s talk.</span>
          </h2>
          <p className="mt-3 font-montreal text-sm leading-relaxed text-white/75 m-0">
            Tell us what you are building and we will reply within 24 business hours with clear next steps.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/start-project"
              className="inline-flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#FFFFFF] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <span>Start a Project</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </span>
            </Link>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 font-montreal text-sm font-medium text-[#FFFFFF] active:scale-[0.97] active:bg-white/[0.12] transition-all duration-150 ease-out"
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
