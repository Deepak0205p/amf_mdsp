'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from '@/common/styles/about.module.css';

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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-gallery-title-desktop"
      className="bg-studio-cream py-16"
    >
      <div className="mx-auto mb-8 flex max-w-[1400px] flex-col gap-3 px-10">
        <p className={`${styles.eyebrow} text-[#C83E00]`}>Around the studio</p>
        <h2
          id="about-gallery-title-desktop"
          className={`${styles.sectionHeading} text-[#171717]`}
        >
          Behind the build
        </h2>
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
            style={{
              transitionDelay: visible ? `${index * 55}ms` : '0ms',
            }}
            className={`${styles.tile} ${tileClass} transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
    </section>
  );
}
