'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './process.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProcessHeroProps {
  /** Tiny uppercase eyebrow pill */
  eyebrow: string;
  /** Optional right-aligned meta line on the eyebrow row */
  meta?: string;
  /** First (accent) line of the huge display headline */
  line1: string;
  /** Second line of the huge display headline */
  line2: string;
  /** Intro paragraph beneath the thin rule */
  intro: string;
}

/**
 * Reference pattern: tiny uppercase eyebrow + huge ultra-condensed uppercase
 * two-line display headline + thin rule + short intro paragraph.
 * Each process page renders exactly one of these — so it owns the page <h1>.
 *
 * Motion (reference section-heading treatment):
 *   • every heading line sits behind an overflow mask and starts at
 *     y 115% / opacity 0, then lifts to y 0% / opacity 1 —
 *     duration 0.8, stagger 0.1, ease back.out(1.6),
 *     ScrollTrigger { start: 'top 80%', toggleActions: 'play none none none' }.
 *   • the eyebrow pill pops in like the reference hero pill:
 *     opacity 0, scale 0.4, y 20 → opacity 1, scale 1, y 0,
 *     duration 0.55, ease back.out(2.5).
 */
export function ProcessHero({ eyebrow, meta, line1, line2, intro }: ProcessHeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-line]'));
      const pill = root.querySelector<HTMLElement>('[data-reveal-pill]');

      // A. Masked line reveal.
      if (lines.length) {
        gsap.set(lines, { y: '115%', opacity: 0 });
        gsap.to(lines, {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
      }

      // B. Eyebrow pill pop (reference hero pill).
      if (pill) {
        gsap.set(pill, {
          opacity: 0,
          scale: 0.4,
          y: 20,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        });
        gsap.to(pill, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.55,
          ease: 'back.out(2.5)',
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <header className={styles.hero} ref={rootRef}>
      <div className={styles.heroTop}>
        <span className={`two26-pill-tag ${styles.revealPill}`} data-reveal-pill>
          {eyebrow}
        </span>
        {meta ? <span className={styles.heroMeta}>{meta}</span> : null}
      </div>

      <h1 className={styles.heroTitle} aria-label={`${line1} ${line2}`}>
        <span className={styles.revealMask} aria-hidden="true">
          <span
            className={`display-hero ${styles.heroLineAccent} ${styles.revealLine}`}
            data-reveal-line
          >
            {line1}
          </span>
        </span>
        <span className={styles.revealMask} aria-hidden="true">
          <span
            className={`display-hero ${styles.heroLineDark} ${styles.revealLine}`}
            data-reveal-line
          >
            {line2}
          </span>
        </span>
      </h1>

      <div className={styles.heroBottom}>
        <span className={styles.heroRule} aria-hidden="true" />
        <p className={styles.heroIntro}>{intro}</p>
      </div>
    </header>
  );
}
