'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES — two26.studio `.section-about` / `.about-char` / `.about-pill`
 *
 *  - The paragraph is split into CHARACTERS (not words).
 *  - Scrub: 0.6 below 992px, 0.8 above.
 *  - Pin distance: 1150 (<480px) / 1550 (<992px) / 2200 (desktop).
 *  - Each character flares to orange (scale 1.12, random ±4deg tilt, 4-way
 *    orange text-shadow) over 3.5s (power1.out) and then settles back to
 *    solid charcoal (scale 1, 0deg) over 3.5s (power1.inOut).
 *  - The three orange pills pop in with back.out(2) at 35 / 72 / 96 % of the
 *    scrubbed timeline.
 * -------------------------------------------------------------------------- */

/** Reference letter animation span (in timeline units). */
const LETTER_ANIM_SPAN = 85;

/** Reference stage durations (timeline units). */
const LETTER_STAGE_DURATION = 3.5;

const ORANGE_FLARE_SHADOW =
  '0.6px 0.6px 0 #FF5400, -0.6px -0.6px 0 #FF5400, 0.6px -0.6px 0 #FF5400, -0.6px 0.6px 0 #FF5400';

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const pill1Ref = useRef<HTMLDivElement>(null);
  const pill2Ref = useRef<HTMLDivElement>(null);
  const pill3Ref = useRef<HTMLDivElement>(null);

  // Existing Amber Flow copy — kept verbatim
  const statementText =
    'We believe high-impact engineering needs absolute focus. That is why we keep our team tight and our technical standards relentless, so every digital product gets our undivided attention and sub-second precision from line zero to global deployment.';

  useEffect(() => {
    const section = sectionRef.current;
    const para = paraRef.current;
    if (!section || !para) return;

    const pills = [pill1Ref.current, pill2Ref.current, pill3Ref.current].filter(
      Boolean
    ) as HTMLElement[];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Split into words -> chars so the reveal can be driven per CHARACTER
    // (reference `.about-char`) while words stay unbreakable.
    const words = statementText.split(' ');
    para.innerHTML = words
      .map(
        (word) =>
          `<span class="about-word" style="display:inline-block;white-space:nowrap">${word
            .split('')
            .map((c) => `<span class="about-char" style="display:inline-block">${c}</span>`)
            .join('')}&nbsp;</span>`
      )
      .join('');

    const chars = Array.from(para.querySelectorAll<HTMLElement>('.about-char'));

    if (reduced) {
      chars.forEach((c) => {
        c.style.color = '#333333';
      });
      pills.forEach((p) => gsap.set(p, { opacity: 1, scale: 1, y: 0 }));
      return;
    }

    // 1. Hardware acceleration & anti-blur on the pinned container
    gsap.set(section, {
      willChange: 'transform',
      backfaceVisibility: 'hidden',
      force3D: true,
    });

    // 2. Initial character state — light tint of the final colour
    chars.forEach((c) => {
      gsap.set(c, {
        color: 'rgba(51,51,51,0.14)',
        scale: 1,
        rotation: 0,
        transformOrigin: 'center center',
      });
    });

    // 3. Pills: hidden & scaled down (reference `.about-pill`)
    if (pills.length) {
      gsap.set(pills, {
        opacity: 0,
        scale: 0.6,
        y: 24,
        transformOrigin: 'center center',
      });
    }

    // 4. Responsive pin distance (reference `getPinDistance`)
    const getPinDistance = () => {
      const width = window.innerWidth;
      if (width < 480) return 1150;
      if (width < 992) return 1550;
      return 2200;
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${getPinDistance()}`,
        pin: true,
        pinSpacing: true,
        scrub: window.innerWidth < 992 ? 0.6 : 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        preventOverlaps: true,
      },
    });

    const totalChars = chars.length;

    chars.forEach((char, i) => {
      const startTime = (i / totalChars) * LETTER_ANIM_SPAN;
      // Randomised once, so a ScrollTrigger refresh never re-rolls the tilt.
      const tilt = gsap.utils.random(-4, 4);

      // Stage 1: flare to orange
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

      // Stage 2: settle back to solid charcoal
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

    // 5. Pop-in pills at the reference milestones (35 / 72 / 96 %)
    const pillMilestones = [35, 72, 96];
    pills.forEach((p, idx) => {
      tl.to(
        p,
        { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' },
        pillMilestones[idx] ?? 96
      );
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [statementText]);

  return (
    <section
      ref={sectionRef}
      aria-label="About Amber Flow"
      className="relative flex min-h-screen w-full select-none items-center justify-center overflow-hidden bg-[#F8EEE8] px-4 py-20 sm:px-8"
    >
      <div className="relative mx-auto w-full max-w-[1100px] text-center">
        {/* Eyebrow — reference "A BIT ABOUT US" style, tiny centered uppercase */}
        <p className={`${styles.eyebrow} mb-8 text-[#333333]/70 sm:mb-12`}>A bit about us</p>

        {/* Orange pill tags floating over the statement.
            The refs sit on the inner pill so the CSS tilt on the wrapper
            survives GSAP's own transform writes. */}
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

        {/* Giant paragraph that reveals / changes color on scroll */}
        <p
          ref={paraRef}
          className={`${styles.displayPara} mx-auto max-w-[16ch] text-center text-[#333333]`}
        >
          {statementText}
        </p>
      </div>
    </section>
  );
}
