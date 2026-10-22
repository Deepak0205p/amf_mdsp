'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Plus, ArrowRight } from 'lucide-react';

export interface ServiceFAQItem {
  question: string;
  answer: string;
  href?: string;
}

interface ServiceFAQProps {
  faqs: ServiceFAQItem[];
  eyebrow?: string;
  heading?: string;
}

/** The reference opens the first item by default and always keeps one open. */
const DEFAULT_OPEN = 0;

/* `useLayoutEffect` warns during SSR — fall back to `useEffect` on the server. */
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * FAQ accordion — the reference's `.faq-item` / `.question-block` /
 * `.faq-block-btm` behaviour (two26.studio `initFaqAccordion`):
 *
 *   OPEN  → answer block  height 0 → auto   (0.5s, back.out(1.6),  +0.05)
 *            logo / plus  rotate 45°        (0.45s, back.out(2),    +0.15)
 *            answer text  opacity 0 → 1, y 20 → 0 (0.4s, power2.out, +0.35)
 *   CLOSE → answer text  opacity → 0, y → 15 (0.22s, power2.in,       +0.00)
 *            logo / plus  rotate → 0°       (0.25s, power2.in,       +0.12)
 *            answer block height → 0, opacity → 0 (0.4s, power2.inOut, +0.15)
 *
 * The hover state (rule colour + slight text shift) is the extra the
 * reference styles on its question rows.
 */
export const ServiceFAQ: React.FC<ServiceFAQProps> = ({
  faqs,
  eyebrow = 'Frequently Asked Questions',
  heading = 'YOUR QUESTIONS, OUR ANSWERS',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(DEFAULT_OPEN);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRunRef = useRef(true);
  const timelinesRef = useRef<gsap.core.Timeline[]>([]);

  /* Initial state — applied before paint so nothing flashes open. */
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-faq-item]'));

    items.forEach((item, index) => {
      const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
      const answer = item.querySelector<HTMLElement>('[data-faq-answer]');
      const logo = item.querySelector<HTMLElement>('[data-faq-logo]');
      const open = index === openIndex;

      if (panel) {
        gsap.set(panel, {
          height: open ? 'auto' : 0,
          opacity: open ? 1 : 0,
          overflow: 'hidden',
        });
      }
      if (answer) gsap.set(answer, { opacity: open ? 1 : 0, y: open ? 0 : 20 });
      if (logo) {
        gsap.set(logo, { rotation: open ? 45 : 0, transformOrigin: 'center center' });
      }
    });
  }, []);

  /* Open / close transitions — reference timings. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-faq-item]'));
    const shouldAnimate =
      !firstRunRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    firstRunRef.current = false;

    timelinesRef.current.forEach((tl) => tl.kill());
    timelinesRef.current = [];

    items.forEach((item, index) => {
      const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
      const answer = item.querySelector<HTMLElement>('[data-faq-answer]');
      const logo = item.querySelector<HTMLElement>('[data-faq-logo]');
      if (!panel || !answer || !logo) return;

      const shouldOpen = index === openIndex;

      if (!shouldAnimate) {
        gsap.set(panel, {
          height: shouldOpen ? 'auto' : 0,
          opacity: shouldOpen ? 1 : 0,
          overflow: 'hidden',
        });
        gsap.set(answer, { opacity: shouldOpen ? 1 : 0, y: shouldOpen ? 0 : 20 });
        gsap.set(logo, {
          rotation: shouldOpen ? 45 : 0,
          transformOrigin: 'center center',
        });
        return;
      }

      const tl = gsap.timeline();

      if (shouldOpen) {
        gsap.set(panel, { overflow: 'hidden' });

        tl.fromTo(
          panel,
          { height: 0, opacity: 0 },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(1.6)',
            onComplete: () => gsap.set(panel, { overflow: 'visible' }),
          },
          0.05
        );

        tl.to(
          logo,
          { rotation: 45, duration: 0.45, ease: 'back.out(2)' },
          0.15
        );

        tl.to(
          answer,
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          0.35
        );
      } else {
        gsap.set(panel, { overflow: 'hidden' });

        tl.to(
          answer,
          { opacity: 0, y: 15, duration: 0.22, ease: 'power2.in' },
          0
        );

        tl.to(
          logo,
          { rotation: 0, duration: 0.25, ease: 'power2.in' },
          0.12
        );

        tl.to(
          panel,
          { height: 0, opacity: 0, duration: 0.4, ease: 'power2.inOut' },
          0.15
        );
      }

      timelinesRef.current.push(tl);
    });
  }, [openIndex]);

  /* Cleanup */
  useEffect(
    () => () => {
      timelinesRef.current.forEach((tl) => tl.kill());
      timelinesRef.current = [];
      gsap.killTweensOf(
        '[data-faq-panel], [data-faq-answer], [data-faq-logo]'
      );
    },
    []
  );

  if (!faqs || faqs.length === 0) return null;

  const handleToggle = (index: number) => {
    // The reference always keeps one item open.
    if (index === openIndex) return;
    setOpenIndex(index);
  };

  return (
    <section aria-label="Frequently asked questions" className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
      <div ref={rootRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Sticky header column — mirrors the reference FAQ's sticky left header */}
        <div className="lg:col-span-4 lg:pr-8">
          <div className="lg:sticky lg:top-32">
            <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
              {eyebrow}
            </span>
            <h2 className="font-nichrome uppercase text-studio-charcoal leading-[0.9] tracking-[-0.02em] text-[clamp(2.1rem,4.4vw,3.6rem)]">
              {heading}
            </h2>
            <div
              className="mt-10 hidden lg:flex w-14 h-14 rounded-full bg-studio-orange items-center justify-center"
              aria-hidden="true"
            >
              <Plus className="w-6 h-6 text-studio-cream" />
            </div>
          </div>
        </div>

        {/* Thin-rule accordion rows */}
        <div className="lg:col-span-8">
          <div className="border-b border-studio-charcoal/15">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const defaultOpen = idx === DEFAULT_OPEN;

              return (
                <div
                  key={idx}
                  data-faq-item
                  className="border-t border-studio-charcoal/15 transition-colors duration-300 hover:border-studio-orange/60"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => handleToggle(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      id={`faq-button-${idx}`}
                      className="w-full flex items-start justify-between gap-5 sm:gap-8 text-left py-6 sm:py-7 group select-none"
                    >
                      <span className="font-montreal font-medium text-base sm:text-lg text-studio-charcoal leading-snug normal-case transition-all duration-300 group-hover:text-studio-orange group-hover:translate-x-1.5">
                        {faq.question}
                      </span>
                      <span
                        data-faq-logo
                        aria-hidden="true"
                        className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                          isOpen
                            ? 'bg-studio-orange border-studio-orange text-studio-cream'
                            : 'border-studio-orange/50 text-studio-orange group-hover:bg-studio-orange group-hover:text-studio-cream group-hover:border-studio-orange'
                        } ${defaultOpen ? 'rotate-45' : ''}`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    data-faq-panel
                    className="overflow-hidden"
                    style={
                      defaultOpen
                        ? { height: 'auto', opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                  >
                    <div className="pb-7 pr-1 sm:pr-16">
                      <div
                        data-faq-answer
                        className="bg-studio-pill border border-studio-orange/30 rounded-[1.75rem] rounded-br-md p-5 sm:p-6"
                        style={
                          defaultOpen
                            ? { opacity: 1, transform: 'translateY(0px)' }
                            : { opacity: 0, transform: 'translateY(20px)' }
                        }
                      >
                        <p className="font-montreal text-sm sm:text-base text-studio-charcoal/85 leading-relaxed">
                          {faq.answer}
                        </p>
                        {faq.href && (
                          <Link
                            href={faq.href}
                            className="mt-4 inline-flex items-center gap-2 font-montreal text-[11px] uppercase tracking-[0.16em] font-medium text-studio-orange hover:underline"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
