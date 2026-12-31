import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found — Amber Flow',
  description: 'This page could not be found. Return home or explore Amber Flow services.',
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#F8EEE8] px-5 sm:px-8 py-24 text-center text-[#171717]">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,84,0,0.16) 0%, rgba(200,62,0,0.04) 36%, transparent 66%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <span className="inline-flex items-center gap-2 font-nichrome text-xs font-bold uppercase tracking-[0.18em] text-[#C83E00] mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5400]" aria-hidden="true" />
          Error 404
        </span>

        {/* Big glitch/ghost-offset 404 display */}
        <div className="relative inline-block select-none" aria-hidden="true">
          <span className="block font-nichrome text-[clamp(6.5rem,26vw,13.5rem)] font-bold leading-[0.84] tracking-[-0.04em] text-[#171717]">
            404
          </span>
          <span className="pointer-events-none absolute left-[4px] top-[3px] font-nichrome text-[clamp(6.5rem,26vw,13.5rem)] font-bold leading-[0.84] tracking-[-0.04em] text-[#C83E00]/35 mix-blend-multiply">
            404
          </span>
        </div>

        <h1 className="mt-4 font-nichrome text-[clamp(1.75rem,5.5vw,2.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#171717] [text-wrap:balance]">
          Wrong turn. This route doesn&rsquo;t exist.
        </h1>

        <p
          className="mx-auto mt-3 max-w-md font-montreal text-[15px] sm:text-base leading-relaxed text-[#5C524B]"
          style={{ color: '#5C524B', opacity: 1 }}
        >
          The page you&rsquo;re looking for may have moved or been renamed. Head back home or explore what we build.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="af-shine inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#171717] px-7 font-montreal text-[15px] font-semibold text-[#FFFFFF] active:scale-[0.97] transition-all duration-150 ease-out hover:bg-[#C83E00]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-[#171717]/20 bg-[#FFFFFF] px-7 font-montreal text-[15px] font-semibold text-[#171717] active:scale-[0.97] transition-all duration-150 ease-out hover:border-[#171717]"
          >
            <span>Explore Services</span>
            <ArrowUpRight className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
