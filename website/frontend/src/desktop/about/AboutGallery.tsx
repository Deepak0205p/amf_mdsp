'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { attachMagneticDualHeading, prefersReducedMotion } from '@/components/about/motion';
import styles from '@/common/styles/about.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const TILE_CLASSES = [
  styles.tile1,
  styles.tile2,
  styles.tile3,
  styles.tile4,
  styles.tile5,
  styles.tile6,
  styles.tile7,
  styles.tile8,
];

export function AboutGalleryDesktop() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const heading = headingRef.current;
    const ghost = ghostRef.current;
    if (!root) return;

    if (prefersReducedMotion()) return;

    let detachMagnetic: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-gallery-tile]'));

      if (tiles.length) {
        gsap.set(tiles, {
          opacity: 0,
          scale: 0.6,
          y: 30,
          transformOrigin: 'center center',
        });

        gsap.to(tiles, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'back.out(2.2)',
          scrollTrigger: {
            trigger: root,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
      }
    }, root);

    if (heading && ghost) {
      detachMagnetic = attachMagneticDualHeading(ghost, heading);
    }

    return () => {
      detachMagnetic?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-gallery-title-desktop"
      className="bg-studio-cream py-12"
    >
      <div className="mx-auto mb-8 flex max-w-[1400px] flex-col gap-6 px-10">
        <p className={`${styles.eyebrow} text-studio-charcoal`}>Around the studio</p>

        <div ref={headingRef} className={styles.dual}>
          <h2
            id="about-gallery-title-desktop"
            className={`${styles.sectionHeading} ${styles.dualBase} max-w-[10ch]`}
          >
            Behind the build
          </h2>
          <span
            ref={ghostRef}
            aria-hidden="true"
            className={`${styles.sectionHeading} ${styles.dualGhost} max-w-[10ch]`}
          >
            Behind the build
          </span>
        </div>
      </div>

      <div
        className={`${styles.strip} pl-10 pr-10`}
        role="region"
        tabIndex={0}
        aria-label="Studio gallery strip"
      >
        {TILE_CLASSES.map((tileClass, index) => (
          <div
            key={index}
            data-gallery-tile
            className={`${styles.tile} ${tileClass}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </section>
  );
}
