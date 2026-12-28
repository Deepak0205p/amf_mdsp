'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from '@/components/home/home.module.css';

const TESTIMONIALS = [
  {
    quote:
      'Amber Flow completely transformed our technical infrastructure. Our core web vitals jumped straight to 99/100, and our custom AI automation saved over 40 engineering hours every single week.',
    client: 'Aarav Sharma',
    role: 'CTO & Co-Founder',
    company: 'ApexFlow Technologies',
  },
  {
    quote:
      'Finding an engineering studio that writes pristine TypeScript without cutting corners on responsive aesthetics is rare. Amber Flow delivered ahead of deadline and with zero bugs.',
    client: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'Veloce Global',
  },
  {
    quote:
      "Their sub-second performance philosophy isn't just marketing—our mobile app launch converted 3.2x higher than our previous release. Remarkable attention to detail.",
    client: 'Rohan Varma',
    role: 'Founder',
    company: 'Kuro Digital',
  },
];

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
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 rounded-3xl bg-[#FF5400] px-4 py-12">
        <p className={`${styles.eyebrow} text-[#FFFFFF]/85`}>Client Feedback</p>

        <h2 className={`${styles.displaySection} text-center text-[#FFFFFF]`}>
          Apparently, They Like Us
        </h2>

        <div
          aria-live="polite"
          className="w-full rounded-2xl border border-[#FF5400] bg-[#FFFFFF] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
        >
          <blockquote>
            <p className="text-lg font-bold leading-snug text-[#C83E00]">
              &ldquo;{item.quote}&rdquo;
            </p>
          </blockquote>

          <div className="mt-5 flex items-center gap-3 border-t border-[#FF5400]/25 pt-4">
            <span className={`${styles.initialsChip} !h-10 !w-10 shrink-0`} aria-hidden="true">
              {initialsOf(item.client)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-black">{item.client}</p>
              <p className="truncate text-xs text-[#333333]/75">
                {item.role} • {item.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#F0E3DA] active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="min-w-[3.5rem] text-center text-sm font-medium tabular-nums text-[#FFFFFF]">
            {currentIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#F0E3DA] active:scale-95"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.client}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Show testimonial from ${t.client}`}
              aria-current={idx === currentIndex}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-7 bg-black' : 'w-2.5 bg-black/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
