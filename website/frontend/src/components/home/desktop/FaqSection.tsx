'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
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
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const rootRef = useRef<HTMLElement>(null);
  const openIndexRef = useRef(openIndex);

  useEffect(() => {
    openIndexRef.current = openIndex;
  }, [openIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-faq-item]'));

    const getItem = (idx: number) => {
      const item = items[idx] ?? null;
      return {
        item,
        wrap: item?.querySelector<HTMLElement>('[data-faq-answer]') ?? null,
        text: item?.querySelector<HTMLElement>('[data-faq-text]') ?? null,
        icon: item?.querySelector<SVGElement>('[data-faq-icon]') ?? null,
      };
    };

    items.forEach((_, idx) => {
      const { wrap, text, icon } = getItem(idx);
      const isOpen = idx === 0;
      if (wrap) {
        gsap.set(wrap, {
          height: isOpen ? 'auto' : 0,
          scale: isOpen ? 1 : 0,
          opacity: isOpen ? 1 : 0,
          transformOrigin: 'left center',
        });
      }
      if (text) gsap.set(text, { opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 });
      if (icon) {
        gsap.set(icon, {
          rotation: isOpen ? 45 : 0,
          scale: 1,
          transformOrigin: 'center center',
        });
      }
    });

    const openItem = (idx: number) => {
      const { wrap, text, icon } = getItem(idx);
      if (!wrap) return;

      if (reduced) {
        gsap.set(wrap, { height: 'auto', scale: 1, opacity: 1 });
        if (text) gsap.set(text, { opacity: 1, y: 0 });
        if (icon) gsap.set(icon, { scale: 1, rotation: 45 });
        return;
      }

      const openTl = gsap.timeline();

      openTl.fromTo(
        wrap,
        { height: 0, scale: 0 },
        {
          height: 'auto',
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.6)',
          onComplete: () => {
            gsap.set(wrap, { height: 'auto' });
          },
        },
        0.05
      );

      if (icon) {
        openTl.fromTo(
          icon,
          { scale: 0.75 },
          {
            scale: 1,
            rotation: 45,
            duration: 0.45,
            ease: 'back.out(2)',
          },
          0.15
        );
      }

      if (text) {
        openTl.to(text, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.35);
      }
    };

    const closeItem = (idx: number) => {
      const { wrap, text, icon } = getItem(idx);
      if (!wrap) return;

      if (reduced) {
        gsap.set(wrap, { height: 0, scale: 0, opacity: 0 });
        if (text) gsap.set(text, { opacity: 0, y: 20 });
        if (icon) gsap.set(icon, { scale: 1, rotation: 0 });
        return;
      }

      const closeTl = gsap.timeline();

      if (text) {
        closeTl.to(text, { opacity: 0, y: 15, duration: 0.22, ease: 'power2.in' }, 0);
      }

      if (icon) {
        closeTl.to(icon, { scale: 0.75, rotation: 0, duration: 0.25, ease: 'power2.in' }, 0.12);
      }

      closeTl.to(
        wrap,
        {
          scale: 0,
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
        },
        0.15
      );
    };

    const handlers: Array<() => void> = [];

    items.forEach((item, idx) => {
      const trigger = item.querySelector<HTMLElement>('[data-faq-trigger]');
      if (!trigger) return;

      const handler = () => {
        if (openIndexRef.current === idx) return;

        const previous = openIndexRef.current;
        if (previous !== null) closeItem(previous);

        openItem(idx);
        openIndexRef.current = idx;
        setOpenIndex(idx);
      };

      trigger.addEventListener('click', handler);
      handlers.push(() => trigger.removeEventListener('click', handler));
    });

    const handleResize = () => {
      const current = openIndexRef.current;
      if (current === null) return;
      const { wrap } = getItem(current);
      if (wrap) gsap.set(wrap, { height: 'auto' });
    };
    window.addEventListener('resize', handleResize);

    return () => {
      handlers.forEach((fn) => fn());
      window.removeEventListener('resize', handleResize);
      const animated: Element[] = [];
      items.forEach((_, idx) => {
        const { wrap, text, icon } = getItem(idx);
        if (wrap) animated.push(wrap);
        if (text) animated.push(text);
        if (icon) animated.push(icon);
      });
      gsap.killTweensOf(animated);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Frequently asked questions"
      className="w-full select-none bg-[#F8EEE8] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 gap-16">
        <div className="sticky top-28 min-h-[70svh] self-start">
          <p className={`${styles.eyebrow} text-black`}>Common Questions</p>
          <h2 className={`${styles.displaySection} mt-6 max-w-[8ch] text-[#333333]`}>
            Things You Might Ask
          </h2>
        </div>

        <div>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                data-faq-item
                className={`${styles.ruleRow} ${styles.faqRow} py-7`}
              >
                <h3>
                  <button
                    type="button"
                    data-faq-trigger
                    aria-expanded={isOpen}
                    aria-controls={`faq-desktop-answer-${idx}`}
                    className="flex w-full items-start justify-between gap-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]"
                  >
                    <span className="text-lg font-semibold leading-snug text-[#333333] transition-colors duration-300 hover:text-[#C83E00] lg:text-xl">
                      {faq.q}
                    </span>
                    <span
                      className={`${styles.faqIconCircle} mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-[#FF5400] bg-[#FF5400] text-[#FFFFFF]'
                          : 'border-[rgba(51,51,51,0.3)] text-[#333333]'
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        data-faq-icon
                        className={styles.faqIconPlus}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-desktop-answer-${idx}`}
                  data-faq-answer
                  className={styles.faqAnswerWrap}
                >
                  <div className={styles.faqAnswerInner}>
                    <p
                      data-faq-text
                      className="max-w-2xl pr-12 pt-4 text-base leading-relaxed text-[#333333]/75"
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
