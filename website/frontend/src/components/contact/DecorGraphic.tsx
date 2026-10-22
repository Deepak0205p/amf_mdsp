'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './contact.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Decorative ribbon graphic for the contact hero, echoing the reference
 * overlay's decorative SVG anchored at the bottom of the screen.
 * Purely ornamental (aria-hidden).
 *
 * Motion (reference values):
 *   • the graphic pops in like the reference contact image —
 *     opacity 0, scale 0.8, rotation ±3deg → opacity 1, scale 1, rotation 0,
 *     duration 0.75, ease back.out(1.8).
 *   • it drifts with the page (parallax, scrub 0.8) while the inner ribbon
 *     keeps floating slowly.
 */
export function DecorGraphic() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      // A. Reference contact-image pop.
      gsap.fromTo(
        wrap,
        {
          opacity: 0,
          scale: 0.8,
          rotation: gsap.utils.random(-3, 3),
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.75,
          delay: 0.85,
          ease: 'back.out(1.8)',
          transformOrigin: 'bottom center',
        },
      );

      // B. Parallax drift as the page scrolls.
      gsap.to(wrap, {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-6 right-[-4%] z-0 hidden w-[42vw] max-w-[520px] select-none sm:block lg:right-[6%] ${styles.decorWrap}`}
    >
      <div className={styles.decor}>
        <svg
          viewBox="0 0 520 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-[0_18px_40px_rgba(255,84,0,0.18)]"
        >
          {/* Pink underlay ribbon */}
          <path
            d="M40 250C120 250 130 60 250 60C370 60 360 250 480 250"
            stroke="#F9E2E1"
            strokeWidth="54"
            strokeLinecap="round"
          />
          {/* Orange serpentine ribbon */}
          <path
            d="M40 235C130 235 140 55 260 55C380 55 370 235 480 235"
            stroke="#FF5400"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Small orbit dots */}
          <circle cx="40" cy="235" r="12" fill="#333333" />
          <circle cx="480" cy="235" r="12" fill="#FF5400" />
          <circle cx="260" cy="55" r="8" fill="#F9E2E1" stroke="#FF5400" strokeWidth="4" />
        </svg>
      </div>
    </div>
  );
}
