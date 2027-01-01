'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from '@/common/styles/home.module.css';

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Frequently asked questions"
      className="w-full select-none bg-[#F8EEE8] px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <h2 className={`${styles.displaySection} max-w-[8ch] text-[#333333]`}>
            Things You Might Ask
          </h2>
        </div>

        <div className="lg:col-span-7">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                style={{
                  transitionDelay: visible ? `${idx * 65}ms` : '0ms',
                }}
                className={`${styles.ruleRow} ${styles.faqRow} group py-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isOpen}
                    aria-controls={`faq-desktop-answer-${idx}`}
                    className="flex w-full items-center justify-between gap-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums transition-colors duration-300 ${
                          isOpen ? 'text-[#C83E00]' : 'text-[#5C524B]/60 group-hover:text-[#C83E00]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-lg font-semibold leading-snug transition-colors duration-300 lg:text-xl ${
                          isOpen ? 'text-[#C83E00]' : 'text-[#333333] group-hover:text-[#C83E00]'
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? 'scale-105 border-[#FF5400] bg-[#FF5400] text-[#FFFFFF] shadow-[0_8px_20px_-6px_rgba(255,84,0,0.45)]'
                          : 'border-[rgba(51,51,51,0.25)] bg-white/60 text-[#333333] group-hover:scale-105 group-hover:border-[#FF5400]/60'
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        className={`transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-desktop-answer-${idx}`}
                  className={`grid pl-9 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="max-w-2xl pr-12 pt-3.5 text-base leading-relaxed"
                      style={{ color: '#333333' }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="border-b border-[rgba(51,51,51,0.22)]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
