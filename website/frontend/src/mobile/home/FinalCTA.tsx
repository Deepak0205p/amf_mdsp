'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

export function FinalCTA() {
  return (
    <section
      aria-label="Start a project"
      className="w-full bg-[#F8EEE8] px-4 py-14"
    >
      <div className="relative mx-auto flex w-full max-w-lg flex-col gap-6 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1A1614_0%,#2A1912_55%,#5C230C_100%)] px-6 py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(248, 238, 232, 0.28) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative z-10 flex flex-col gap-5">
          <h2
            className="font-nichrome text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl"
            style={{ color: '#F8EEE8' }}
          >
            Okay, that&rsquo;s enough website.{' '}
            <span style={{ color: '#FF5400' }}>Let&rsquo;s talk.</span>
          </h2>

          <p
            className="text-sm leading-relaxed"
            style={{ color: 'rgba(248, 238, 232, 0.78)' }}
          >
            Tell us about your product, your timeline, or what you want to build. We&rsquo;ll
            get back to you within 24 hours.
          </p>

          <div className="mt-2 flex w-full flex-col gap-3">
            <Link
              href="/start-project"
              aria-label="Start a project with Amber Flow"
              className="flex min-h-[50px] w-full items-center justify-between rounded-full bg-[#FF5400] py-1.5 pl-6 pr-1.5 text-sm font-semibold uppercase tracking-wider text-[#171717] active:scale-[0.98]"
            >
              <span>Start a Project</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-[#F8EEE8]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <a
              href="mailto:hello@amberflow.space"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] text-sm font-medium text-[#F8EEE8]"
            >
              <Mail className="h-4 w-4 text-[#FF5400]" aria-hidden="true" />
              <span>hello@amberflow.space</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
