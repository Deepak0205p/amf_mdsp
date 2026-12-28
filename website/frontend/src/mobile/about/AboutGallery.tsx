'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/components/about/motion';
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

export function AboutGalleryMobile() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-mob-tile]', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-gallery-title-mobile"
      className="bg-studio-cream py-10"
    >
      <div className="mx-auto mb-8 flex max-w-lg flex-col gap-3 px-5">
        <p className={`${styles.eyebrow} text-studio-charcoal`}>Around the studio</p>
        <h2
          id="about-gallery-title-mobile"
          className={`${styles.sectionHeading} text-studio-charcoal`}
        >
          Behind the build
        </h2>
      </div>

      <div
        className={`${styles.strip} px-5 snap-x snap-mandatory`}
        role="region"
        tabIndex={0}
        aria-label="Studio gallery strip"
      >
        {TILE_CLASSES.map((tileClass, index) => (
          <div
            key={index}
            data-mob-tile
            className={`${styles.tile} ${tileClass} snap-start`}
            aria-hidden="true"
          />
        ))}
      </div>
    </section>
  );
}
