'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import type { ServiceFAQProps } from '@/desktop/services/ServiceFAQ';

export const ServiceFAQ: React.FC<ServiceFAQProps> = ({
  faqs,
  eyebrow = 'Frequently Asked Questions',
  heading = 'YOUR QUESTIONS, OUR ANSWERS',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section aria-label="Frequently asked questions" className="px-5 py-14 bg-[#F8EEE8]">
      <div className="mb-6">
        <span className="inline-flex items-center rounded-full bg-[#333333] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF] mb-3">
          {eyebrow}
        </span>
        <h2 className="font-nichrome uppercase text-[#333333] leading-[0.92] tracking-[-0.02em] text-[clamp(2rem,9.5vw,3rem)]">
          {heading}
        </h2>
      </div>

      <div className="space-y-2.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? 'bg-[#FFFFFF] border-[#FF5400]/45'
                  : 'bg-[#FFFFFF]/70 border-[#171717]/[0.12]'
              }`}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-mobile-panel-${idx}`}
                  id={`faq-mobile-button-${idx}`}
                  className="w-full min-h-[56px] flex items-center justify-between gap-3 text-left px-4 py-3.5"
                >
                  <span className="font-montreal font-medium text-[15px] text-[#333333] leading-snug">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#FF5400] border-[#FF5400] text-[#FFFFFF] rotate-45'
                        : 'border-[#FF5400]/45 text-[#C83E00]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={`faq-mobile-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-mobile-button-${idx}`}
                  className="px-4 pb-4"
                >
                  <div className="rounded-xl bg-[#F0E3DA] border border-[#FF5400]/20 p-3.5">
                    <p className="font-montreal text-sm text-[#333333]/85 leading-relaxed">
                      {faq.answer}
                    </p>
                    {faq.href && (
                      <Link
                        href={faq.href}
                        className="mt-3 min-h-[44px] inline-flex items-center gap-2 font-montreal text-xs uppercase tracking-[0.14em] font-semibold text-[#C83E00]"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
