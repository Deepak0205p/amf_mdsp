'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processData } from '@/data/process';
import styles from './process.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Full-bleed marquee band — reference signature (uppercase display items
 * separated by a bullet, pink band, endless horizontal scroll).
 * Content is the client's own phases, pulled straight from @/data/process.
 *
 * Motion (reference hero marquee): the pink ribbon DRAWS itself in when the
 * band reaches the viewport (duration 1.3, ease power2.out, ScrollTrigger
 * start 'top 85%', once) while the display items fade in behind it.
 */
export function ProcessMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const band = root.querySelector<HTMLElement>('[data-marquee-band]');
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-marquee-item]'));

      if (band) {
        gsap.fromTo(
          band,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: 'power2.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: root,
              start: 'top 85%',
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, x: 36 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 85%',
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const renderGroup = (groupIndex: number) => (
    <div className={styles.marqueeGroup} key={`group-${groupIndex}`} aria-hidden={groupIndex > 0}>
      {processData.map((step) => (
        <span className={styles.marqueeItem} key={`${groupIndex}-${step.number}`} data-marquee-item>
          <span className={styles.marqueeIndex}>{step.number}</span>
          <span>{step.phase}</span>
          <span className={styles.marqueeDot}>•</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={styles.marquee} role="presentation" ref={rootRef}>
      {/* Pink band — drawn in from the left when the marquee enters the view. */}
      <span className={styles.marqueeBand} data-marquee-band aria-hidden="true" />
      <div className={styles.marqueeTrack}>
        {renderGroup(0)}
        {renderGroup(1)}
      </div>
    </div>
  );
}
