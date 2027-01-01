'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

const TESTIMONIALS = [
  {
    quote:
      'Amber Flow completely transformed our technical infrastructure. Our Core Web Vitals jumped straight to 99/100, and our custom AI automation saved over 40 engineering hours every single week.',
    client: 'Aarav Sharma',
    role: 'CTO & Co-Founder',
    company: 'ApexFlow Technologies',
    outcome: '99/100 Web Vitals · 40h/wk Saved',
  },
  {
    quote:
      'Finding an engineering studio that writes pristine TypeScript without cutting corners on responsive aesthetics is rare. Amber Flow delivered ahead of deadline and with zero bugs.',
    client: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'Veloce Global',
    outcome: 'Ahead of Schedule · Zero Bugs',
  },
  {
    quote:
      "Their sub-second performance philosophy isn't just marketing—our mobile app launch converted 3.2× higher than our previous release. Remarkable attention to detail.",
    client: 'Rohan Varma',
    role: 'Founder',
    company: 'Kuro Digital',
    outcome: '3.2× Launch Conversion',
  },
] as const;

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const item = TESTIMONIALS[currentIndex];

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  return (
    <section aria-label="Client testimonials" className="w-full bg-[#F8EEE8] px-4 py-12">
      <div className="relative mx-auto flex w-full max-w-lg flex-col gap-6 overflow-hidden rounded-3xl border border-[#FF5400]/20 bg-[linear-gradient(135deg,#FFF6F0_0%,#FAE3E2_48%,#F7CBB8_100%)] px-5 py-10 text-[#171717]">
        <h2 className={`${styles.displaySection} text-center text-[#171717]`}>
          What Founders Say
        </h2>

        <div
          aria-live="polite"
          className="w-full rounded-2xl border border-white/70 bg-white/85 p-5 backdrop-blur-md shadow-[0_12px_32px_-16px_rgba(23,23,23,0.12)]"
        >
          <span
            aria-hidden="true"
            className="block font-nichrome text-3xl leading-none text-[#FF5400]"
          >
            &ldquo;
          </span>

          <blockquote className="mt-3">
            <p className="text-[15px] leading-relaxed text-[#2A2623]">
              &ldquo;{item.quote}&rdquo;
            </p>
          </blockquote>

          <div className="mt-5 flex items-center gap-3 border-t border-[#171717]/[0.08] pt-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#FF5400_0%,#C83E00_100%)] font-mono text-xs font-bold text-white"
              aria-hidden="true"
            >
              {initialsOf(item.client)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#171717]">{item.client}</p>
              <p className="truncate font-mono text-[11px] uppercase tracking-wider text-[#5C524B]">
                {item.role} · {item.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white/85 text-[#171717] active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[3.5rem] text-center font-mono text-xs tabular-nums text-[#5C524B]">
            {currentIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white/85 text-[#171717] active:scale-95"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
