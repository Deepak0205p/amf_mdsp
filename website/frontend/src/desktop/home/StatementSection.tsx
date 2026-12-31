'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LETTER_ANIM_SPAN = 85;
const LETTER_STAGE_DURATION = 3.5;

const ORANGE_FLARE_SHADOW =
  '0.6px 0.6px 0 #FF5400, -0.6px -0.6px 0 #FF5400, 0.6px -0.6px 0 #FF5400, -0.6px 0.6px 0 #FF5400';

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const pill1Ref = useRef<HTMLDivElement>(null);
  const pill2Ref = useRef<HTMLDivElement>(null);
  const pill3Ref = useRef<HTMLDivElement>(null);

  const statementText =
    'We believe high-impact engineering needs absolute focus. That is why we keep our team tight and our technical standards relentless, so every digital product gets our undivided attention and sub-second precision from line zero to global deployment.';

  useEffect(() => {
    // Avoid GSAP ScrollTrigger pin DOM-wrapping on mobile during initial hydration
    // before useIsMobile() swaps to MobileStatementSection (prevents removeChild crash).
    if (window.matchMedia('(max-width: 767px)').matches) return;

    const section = sectionRef.current;
    const para = paraRef.current;
    if (!section || !para) return;

    const pills = [pill1Ref.current, pill2Ref.current, pill3Ref.current].filter(
      Boolean
    ) as HTMLElement[];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    gsap.set(section, {
      willChange: 'transform',
      backfaceVisibility: 'hidden',
      force3D: true,
    });

    chars.forEach((c) => {
      gsap.set(c, {
        color: 'rgba(51,51,51,0.14)',
        scale: 1,
        rotation: 0,
        transformOrigin: 'center center',
      });
    });

    if (pills.length) {
      gsap.set(pills, {
        opacity: 0,
        scale: 0.6,
        y: 24,
        transformOrigin: 'center center',
      });
    }

    const getPinDistance = () => {
      const width = window.innerWidth;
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
      const tilt = gsap.utils.random(-4, 4);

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

    const pillMilestones = [35, 72, 96];
    pills.forEach((p, idx) => {
      tl.to(
        p,
        { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' },
        pillMilestones[idx] ?? 96
      );
    });

    return () => {
      tl.scrollTrigger?.kill(true);
      tl.kill();
    };
  }, [statementText]);

  return (
    <section
      ref={sectionRef}
      aria-label="About Amber Flow"
      className="relative flex min-h-screen w-full select-none items-center justify-center overflow-hidden bg-[#F8EEE8] px-8 py-20"
    >
      <div className="relative mx-auto w-full max-w-[1100px] text-center">
        <p className={`${styles.eyebrow} mb-12 text-[#333333]/70`}>A bit about us</p>

        <div className="pointer-events-none">
          <div
            className="pointer-events-auto absolute top-[6%] left-[4%] z-20"
            style={{ transform: 'rotate(-7deg)' }}
          >
            <span ref={pill1Ref} className={`${styles.pillBase} ${styles.pillOrange}`}>
              Relentless Focus
            </span>
          </div>
          <div
            className="pointer-events-auto absolute right-[3%] top-[44%] z-20"
            style={{ transform: 'rotate(6deg)' }}
          >
            <span ref={pill2Ref} className={`${styles.pillBase} ${styles.pillOrange}`}>
              Clean Architecture
            </span>
          </div>
          <div
            className="pointer-events-auto absolute bottom-[4%] left-[14%] z-20"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <span ref={pill3Ref} className={`${styles.pillBase} ${styles.pillOrange}`}>
              No Mediocre Code
            </span>
          </div>
        </div>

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
