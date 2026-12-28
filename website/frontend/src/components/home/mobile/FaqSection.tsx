'use client';

import React, { useState } from 'react';
import styles from '@/components/home/home.module.css';

const faqs = [
  {
    q: 'What kind of projects does Amber Flow take on?',
    a: 'We specialize in custom web applications, high-performance mobile apps, and practical AI workflow automations. Everything we build is architected from clean, bespoke code without reliance on bloated generic templates.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Most standard projects take between 3 to 6 weeks from initial architecture to production launch. Larger enterprise or bespoke AI platforms typically take 8 to 12 weeks with milestone reviews every single week.',
  },
  {
    q: 'Do you offer ongoing technical maintenance and support?',
    a: 'Yes. Every project includes 30 days of complimentary post-launch support and performance monitoring. Following that, we offer dedicated monthly engineering retainers for continuous improvements.',
  },
  {
    q: 'How does code ownership work?',
    a: 'You own 100% of the code, intellectual property, and infrastructure configurations upon final payment. We do not lock you into proprietary hosting or closed ecosystems.',
  },
  {
    q: 'Can you integrate AI models into our existing software?',
    a: 'Absolutely. We regularly audit existing architectures and build robust custom API layers, background worker queues, and fine-tuned LLM agents directly into existing databases and client apps.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      aria-label="Frequently asked questions"
      className="w-full bg-[#F8EEE8] px-4 py-10"
    >
      <div className="mx-auto w-full max-w-lg">
        <div className="text-center">
          <p className={`${styles.eyebrow} text-black`}>Common Questions</p>
          <h2 className={`${styles.displaySection} mt-3 text-[#333333]`}>
            Things You Might Ask
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[rgba(51,51,51,0.18)] border-y border-[rgba(51,51,51,0.18)]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="py-4">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-mobile-answer-${idx}`}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] font-semibold leading-snug text-[#333333]">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#FF5400] bg-[#FF5400] text-[#FFFFFF]'
                          : 'border-[rgba(51,51,51,0.3)] text-[#333333]'
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                      >
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                {isOpen ? (
                  <p
                    id={`faq-mobile-answer-${idx}`}
                    className="pt-3 text-sm leading-relaxed text-[#333333]/75"
                  >
                    {faq.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
