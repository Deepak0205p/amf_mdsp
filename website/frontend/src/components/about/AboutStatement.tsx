'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { agencyData } from '@/data/agency';
import styles from './about.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/** Reference letter animation span (in timeline units). */
const LETTER_ANIM_SPAN = 85;

/** Reference stage durations (timeline units). */
const LETTER_STAGE_DURATION = 3.5;

const ORANGE_FLARE_SHADOW =
  '0.6px 0.6px 0 #FF5400, -0.6px -0.6px 0 #FF5400, 0.6px -0.6px 0 #FF5400, -0.6px 0.6px 0 #FF5400';

/**
 * Reference pin distance — scales with the viewport.
 * (two26.studio `.section-about` / `initAboutPinned`)
 */
const getPinDistance = () => {
  const width = window.innerWidth;
  if (width < 480) return 1150; // Mobile portrait
  if (width < 992) return 1550; // Tablet
  return 2200; // Desktop
};

/**
 * Big statement block — the reference's pinned, per-character scrubbed
 * paragraph (two26.studio `.section-about` / `.about-para` / `.about-char`)
 * with the three `.about-pill` tags popping in at the reference milestones.
 *
 * Every character starts in a light orange tint and is scrubbed through a
 * glowing orange, tilted state before settling into solid charcoal, while
 * the section is pinned and the scroll drives the timeline.
 */
export function AboutStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const pill1Ref = useRef<HTMLSpanElement>(null);
  const pill2Ref = useRef<HTMLSpanElement>(null);
  const pill3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const chars = Array.from(section.querySelectorAll<HTMLElement>('[data-scrub-char]'));
    if (!chars.length) return;

    const pills = [pill1Ref.current, pill2Ref.current, pill3Ref.current].filter(
      Boolean
    ) as HTMLElement[];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      chars.forEach((char) => {
        char.style.color = '#333333';
      });
      pills.forEach((pill) => gsap.set(pill, { opacity: 1, scale: 1, y: 0 }));
      return;
    }

    const ctx = gsap.context(() => {
      /* 1. Hardware acceleration & anti-blur on the pinned container. */
      gsap.set(section, {
        willChange: 'transform',
        backfaceVisibility: 'hidden',
        force3D: true,
      });

      /* 2. Initial character state — light tint, upright, no glow. */
      gsap.set(chars, {
        color: 'rgba(255, 84, 0, 0.45)',
        scale: 1,
        rotation: 0,
        transformOrigin: 'center center',
        textShadow: '0px 0px 0px rgba(255,84,0,0)',
        willChange: 'transform, color',
        backfaceVisibility: 'hidden',
      });

      /* 3. Pills: hidden & scaled down (reference `.about-pill`). */
      if (pills.length) {
        gsap.set(pills, {
          opacity: 0,
          scale: 0.6,
          y: 24,
          transformOrigin: 'center center',
        });
      }

      /* 4. Responsive scrubbed pinned timeline. */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getPinDistance()}`,
          pin: section,
          pinSpacing: true,
          scrub: window.innerWidth < 992 ? 0.6 : 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
          preventOverlaps: true,
        },
      });

      const totalChars = chars.length;

      chars.forEach((char, index) => {
        const startTime = (index / totalChars) * LETTER_ANIM_SPAN;
        // Randomised once, so a ScrollTrigger refresh never re-rolls the tilt.
        const tilt = gsap.utils.random(-4, 4);

        // Stage 1 — scale up, random tilt, thick glowing orange.
        tl.to(
          char,
          {
            color: '#FF5400',
            scale: 1.12,
            rotation: tilt,
            textShadow: ORANGE_FLARE_SHADOW,
            duration: LETTER_STAGE_DURATION,
            ease: 'power1.out',
          },
          startTime
        );

        // Stage 2 — settle back to a clean, solid charcoal glyph.
        tl.to(
          char,
          {
            color: '#333333',
            scale: 1,
            rotation: 0,
            textShadow: '0px 0px 0px rgba(51,51,51,0)',
            duration: LETTER_STAGE_DURATION,
            ease: 'power1.inOut',
          },
          startTime + LETTER_STAGE_DURATION
        );
      });

      /* 5. Pop-in pills at the reference milestones (35 / 72 / 96 %). */
      const pillMilestones = [35, 72, 96];
      pills.forEach((pill, index) => {
        tl.to(
          pill,
          { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' },
          pillMilestones[index] ?? 96
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Who we are"
      className="relative flex min-h-screen w-full select-none items-center justify-center overflow-hidden bg-studio-cream px-4 py-20 sm:px-8"
    >
      <div className="relative mx-auto w-full max-w-[1100px] text-center">
        {/* Eyebrow — tiny centered uppercase */}
        <p className={`${styles.eyebrow} mb-8 text-studio-charcoal/70 sm:mb-12`}>
          Who we are
        </p>

        {/* Orange pill tags floating over the statement (reference `.about-pill`).
            The rotation lives on the wrapper so GSAP's own transform writes
            on the pill never straighten it out. */}
        <div className="pointer-events-none">
          <div
            className="pointer-events-auto absolute -top-6 left-[2%] z-20 sm:top-[6%] sm:left-[4%]"
            style={{ transform: 'rotate(-7deg)' }}
          >
            <span
              ref={pill1Ref}
              className={`${styles.pillBase} ${styles.pillOrange}`}
            >
              Relentless Focus
            </span>
          </div>
          <div
            className="pointer-events-auto absolute right-[2%] top-[44%] z-20 sm:right-[3%]"
            style={{ transform: 'rotate(6deg)' }}
          >
            <span
              ref={pill2Ref}
              className={`${styles.pillBase} ${styles.pillOrange}`}
            >
              Clean Architecture
            </span>
          </div>
          <div
            className="pointer-events-auto absolute -bottom-6 left-[6%] z-20 sm:bottom-[4%] sm:left-[14%]"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <span
              ref={pill3Ref}
              className={`${styles.pillBase} ${styles.pillOrange}`}
            >
              No Mediocre Code
            </span>
          </div>
        </div>

        {/* Giant paragraph that reveals / changes colour on scroll */}
        <p className="mx-auto max-w-5xl text-center font-nichrome text-xl uppercase leading-[1.12] tracking-tight text-studio-charcoal sm:text-3xl lg:text-4xl">
          {agencyData.description.split(' ').map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`} className={styles.scrubWord}>
              {Array.from(word).map((char, charIndex) => (
                <span
                  key={`${char}-${charIndex}`}
                  data-scrub-char
                  className={styles.scrubChar}
                >
                  {char}
                </span>
              ))}
              {'\u00A0'}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
