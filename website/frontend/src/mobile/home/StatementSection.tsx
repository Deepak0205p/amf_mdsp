'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

const CONTRASTS = [
  {
    insteadOf: '4-week handoff chains',
    amberFlow: 'Direct builder access',
    detail: 'Talk straight to the engineers & designers shipping your product.',
  },
  {
    insteadOf: 'Recycled templates & bloat',
    amberFlow: '100% repo & IP ownership',
    detail: 'Custom code built from scratch, with zero proprietary lock-in.',
  },
  {
    insteadOf: 'Radio silence until launch',
    amberFlow: 'Weekly live staging builds',
    detail: 'Test real, clickable progress on a live URL every single week.',
  },
] as const;

export function StatementSection() {
  return (
    <section
      aria-label="About Amber Flow"
      className="relative flex w-full flex-col border-b border-[#171717]/[0.12] bg-[#F8EEE8] px-4 py-14"
    >
      <div className="mx-auto w-full max-w-lg">
        <p className={`${styles.eyebrow} mb-3 text-[#5C524B]`}>A bit about us</p>

        <h2 className="font-nichrome text-5xl uppercase leading-[0.9] tracking-normal text-[#171717]">
          Small Team.
          <span className="block text-[#C83E00]">Sharp Code.</span>
        </h2>

        <p className="mt-4 text-[15px] leading-relaxed text-[#333333]">
          No layers of account managers and no recycled templates. Just senior engineers and
          designers shipping fast digital products end to end.
        </p>

        <div className="mt-7 rounded-2xl border border-[#171717]/[0.1] bg-white p-5 text-[#171717]">
          <div className="flex items-center justify-between gap-2 border-b border-[#171717]/[0.08] pb-3">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C524B]">
              Typical Agency → <strong className="font-bold text-[#C83E00]">Amber Flow</strong>
            </span>
          </div>

          <div className="divide-y divide-[#171717]/[0.08]">
            {CONTRASTS.map((row) => (
              <div key={row.amberFlow} className="py-3.5">
                <span className="block text-xs font-medium text-[#5C524B]/75 line-through">
                  {row.insteadOf}
                </span>
                <p className="mt-1 font-nichrome text-xl font-bold uppercase text-[#C83E00]">
                  {row.amberFlow}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4A433E]">{row.detail}</p>
              </div>
            ))}
          </div>

          <Link
            href="/start-project"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#171717] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
