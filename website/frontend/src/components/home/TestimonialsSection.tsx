'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES — two26.studio `.testimonial-item` / `.testimonial-card`
 *
 *  - Every card sits in the SAME grid cell (grid-area 1 / 1) so the panel is
 *    always perfectly centred, whatever the quote length.
 *  - The active card is straight (rotation 0); the stacked cards behind it
 *    keep an organic tilt.
 *  - Switching cards: the outgoing card flies away and the incoming one
 *    slides in from the opposite side (directional slide), while the
 *    avatar / name block cross-fades in behind it (reference `.faq-logo`
 *    style scale pop + `.faq-answer` style fade-up).
 * -------------------------------------------------------------------------- */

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
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const leaveRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  const total = TESTIMONIALS.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (busyRef.current) return;
      if (nextIndex === currentIndex) return;

      const direction = nextIndex === (currentIndex + 1) % total ? 1 : -1;

      busyRef.current = true;
      setLeavingIndex(currentIndex);
      setCurrentIndex(nextIndex);

      // Wait for React to commit the two layers before animating them.
      requestAnimationFrame(() => {
        const outgoing = leaveRef.current;
        const incoming = mainRef.current;

        const tl = gsap.timeline({
          onComplete: () => {
            setLeavingIndex(null);
            busyRef.current = false;
            // Reset the outgoing slot so the next transition starts clean.
            if (outgoing) gsap.set(outgoing, { clearProps: 'opacity,transform' });
          },
        });

        // Outgoing card slides away in the direction of travel.
        if (outgoing) {
          tl.to(
            outgoing,
            {
              xPercent: direction * 12,
              opacity: 0,
              duration: 0.45,
              ease: 'power2.in',
            },
            0
          );
          const outAttrib = outgoing.querySelector<HTMLElement>(
            '[data-testimonial-attrib]'
          );
          if (outAttrib) {
            tl.to(
              outAttrib,
              { opacity: 0, duration: 0.22, ease: 'power2.in' },
              0
            );
          }
        }

        // Incoming card slides in from the opposite side.
        if (incoming) {
          tl.fromTo(
            incoming,
            { xPercent: direction * -12, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'back.out(1.3)',
            },
            0.05
          );

          // Avatar pops in (reference `.faq-logo`: scale 0 -> 1, back.out(2)).
          const inAvatar = incoming.querySelector<HTMLElement>(
            '[data-testimonial-avatar]'
          );
          if (inAvatar) {
            tl.fromTo(
              inAvatar,
              { opacity: 0, scale: 0.6 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: 'back.out(2)',
              },
              0.15
            );
          }

          // Name / role cross-fade (reference `.faq-answer`: opacity + y).
          const inAttrib = incoming.querySelector<HTMLElement>(
            '[data-testimonial-name]'
          );
          if (inAttrib) {
            tl.fromTo(
              inAttrib,
              { opacity: 0, y: 15 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out',
              },
              0.2
            );
          }
        }
      });
    },
    [currentIndex, total]
  );

  const handleNext = useCallback(
    () => goTo((currentIndex + 1) % total),
    [goTo, currentIndex, total]
  );

  const handlePrev = useCallback(
    () => goTo((currentIndex - 1 + total) % total),
    [goTo, currentIndex, total]
  );

  /* ------------------------------------------------------------------
   * Section entrance — reference `.projects-end` masked line reveal
   * (y '115%' -> '0%', 0.85s, stagger 0.12, back.out(1.4)) plus the
   * card pop (scale 0.4, y 20, opacity 0 -> 1, 0.55s, back.out(2.5)).
   * ---------------------------------------------------------------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const lines = Array.from(
        root.querySelectorAll<HTMLElement>('[data-testimonial-line]')
      );
      const card = root.querySelector<HTMLElement>('[data-testimonial-card]');

      gsap.set(lines, { y: '115%', opacity: 0 });
      if (card) {
        gsap.set(card, {
          opacity: 0,
          scale: 0.4,
          y: 20,
          transformOrigin: 'center center',
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
        },
      });
      tl.timeScale(0.75);

      tl.to(
        lines,
        {
          y: '0%',
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'back.out(1.4)',
        },
        0
      );

      if (card) {
        tl.to(
          card,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: 'back.out(2.5)',
          },
          0.2
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const renderPanel = (index: number) => {
    const item = TESTIMONIALS[index];
    return (
      <>
        <blockquote className={styles.testimonialQuote}>
          <p className={`${styles.displayMedium} text-[#FF5400]`}>
            &ldquo;{item.quote}&rdquo;
          </p>
        </blockquote>

        <div
          data-testimonial-attrib
          className={`${styles.testimonialAttrib} mt-8 flex items-center gap-4 border-t border-[#FF5400]/25 pt-6`}
        >
          <span
            data-testimonial-avatar
            className={styles.initialsChip}
            aria-hidden="true"
          >
            {initialsOf(item.client)}
          </span>
          <div data-testimonial-name>
            <p className="text-base font-semibold text-black sm:text-lg">{item.client}</p>
            <p className="text-sm text-[#333333]/75">
              {item.role} • {item.company}
            </p>
          </div>
        </div>
      </>
    );
  };

  return (
    <section
      ref={rootRef}
      aria-label="Client testimonials"
      className="w-full select-none bg-[#F8EEE8] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-36 lg:pt-28"
    >
      {/* Full-height orange rounded panel */}
      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col items-center justify-center gap-10 rounded-3xl bg-[#FF5400] px-4 py-20 sm:rounded-[2rem] sm:px-8 sm:py-24">
        <p className={`${styles.eyebrow} self-start text-[#FDF8F5]/80`}>Client Feedback</p>

        <h2 className={`${styles.displaySection} max-w-[12ch] text-center text-[#FDF8F5]`}>
          <span className={`${styles.lineMask} -mt-[0.06em] pt-[0.06em]`}>
            <span className={styles.lineInner} data-testimonial-line>
              Apparently, They Like Us
            </span>
          </span>
        </h2>

        {/* Bordered cream testimonial card — every panel shares the same grid cell */}
        <div
          ref={stageRef}
          className={`${styles.testimonialStage} w-full max-w-4xl`}
        >
          {/* Outgoing slot — keeps a stable key so React never remounts the
              incoming panel mid-transition. */}
          <div
            key="leave-slot"
            ref={leaveRef}
            aria-hidden="true"
            className={`${styles.testimonialLayer} pointer-events-none ${
              leavingIndex !== null
                ? 'rounded-3xl border border-[#FF5400] bg-[#FDF8F5] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:p-10 lg:p-12'
                : ''
            }`}
          >
            {leavingIndex !== null ? renderPanel(leavingIndex) : null}
          </div>

          {/* Incoming slot */}
          <div
            key="main-slot"
            ref={mainRef}
            data-testimonial-card
            className={`${styles.testimonialLayer} rounded-3xl border border-[#FF5400] bg-[#FDF8F5] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:p-10 lg:p-12`}
          >
            <div aria-live="polite">{renderPanel(currentIndex)}</div>
          </div>
        </div>

        {/* Controls: prev / counter / next */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#F9E2E1] transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="min-w-[3.5rem] text-center text-sm font-medium tabular-nums text-[#FDF8F5]">
            {currentIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#F9E2E1] transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-2.5">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.client}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Show testimonial from ${t.client}`}
              aria-current={idx === currentIndex}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-7 bg-black' : 'w-2.5 bg-black/35 hover:bg-black/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
