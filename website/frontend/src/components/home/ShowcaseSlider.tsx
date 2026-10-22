'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES — two26.studio `.showcase-slider` / `.showcase-slide`
 *
 *  - The track is a `width: max-content` flex row, moved on the GSAP
 *    ticker (not a CSS keyframe animation).
 *  - Idle speed: 1.5 px/frame, +30% per `data-marquee-speed` level.
 *    The home section uses level 3 -> x1.6 -> 2.4 px/frame.
 *  - The direction follows the scroll direction (down = right-to-left) and
 *    lerps at 0.06 per frame; the scroll velocity adds a decaying boost
 *    (|v| / 220, capped at 10 x speedMultiplier) that decays by 0.92.
 *  - The track wraps seamlessly on the measured set width.
 *  - Every slide gets a proximity "inverse scale": 0.95 at the centre of
 *    the viewport, easing back to 1 towards the sides.
 * -------------------------------------------------------------------------- */

const PHRASES = [
  'MODERN SAAS PLATFORM',
  'REALTIME AI AUTOMATION',
  'FINTECH MOBILE SUITE',
  'HIGH-VOLUME E-COMMERCE',
  'CREATIVE STUDIO WEB',
];

/** Reference `data-marquee-speed="3"` on the home showcase section. */
const SPEED_LEVEL = 3;
const SPEED_MULTIPLIER = 1 + (SPEED_LEVEL - 1) * 0.3;
/** Reference idle speed: 1.5 px/frame x speedMultiplier. */
const BASE_SPEED = 1.5 * SPEED_MULTIPLIER;

/** How much the marquee slows down while hovered. */
const HOVER_SPEED_FACTOR = 0.35;

export function ShowcaseSlider() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slowRef = useRef(false);
  const [repeat, setRepeat] = useState(2);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let setWidth = 0;
    let wrapperWidth = 0;
    let itemData: Array<{ el: HTMLElement; centre: number }> = [];

    let currentX = 0;
    let targetDirection = -1; // -1 = right-to-left (scrolling down)
    let currentDirection = -1;
    let scrollVelocityBoost = 0;

    /* --- Measurement (cached — no per-frame layout reads) ---------- */
    const measure = () => {
      const sets = Array.from(
        track.querySelectorAll<HTMLElement>('[data-marquee-set]')
      );
      if (!sets.length) return;

      setWidth = sets[0].getBoundingClientRect().width;
      wrapperWidth = viewport.getBoundingClientRect().width;

      const trackRect = track.getBoundingClientRect();
      itemData = Array.from(
        track.querySelectorAll<HTMLElement>('[data-marquee-item]')
      ).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          centre: rect.left - trackRect.left + rect.width / 2,
        };
      });
    };

    /* --- Make sure enough sets exist to cover the viewport ---------- */
    const ensureCoverage = () => {
      const sets = Array.from(
        track.querySelectorAll<HTMLElement>('[data-marquee-set]')
      );
      if (!sets.length) return;
      const firstWidth = sets[0].getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      if (firstWidth <= 0) return;
      const needed = Math.max(2, Math.ceil(viewportWidth / firstWidth) + 1);
      setRepeat((prev) => (prev === needed ? prev : needed));
    };

    /* --- The render loop (reference `tick`) ------------------------ */
    const tick = () => {
      currentDirection += (targetDirection - currentDirection) * 0.06;
      scrollVelocityBoost *= 0.92;

      const hoverFactor = slowRef.current ? HOVER_SPEED_FACTOR : 1;
      const delta = BASE_SPEED * currentDirection * hoverFactor + scrollVelocityBoost;
      currentX += delta;

      // Seamless wrap on the measured set width.
      if (setWidth > 0) {
        while (currentX <= -setWidth) currentX += setWidth;
        while (currentX > 0) currentX -= setWidth;
      }

      gsap.set(track, { x: currentX, force3D: true });

      // Proximity inverse scale: 0.95 at the centre -> 1 at the sides.
      if (itemData.length && wrapperWidth > 0) {
        const centre = wrapperWidth / 2 - currentX;
        const halfWidth = wrapperWidth * 0.45 || 400;
        itemData.forEach((item) => {
          const dist = Math.abs(item.centre - centre);
          const norm = Math.min(1, dist / halfWidth);
          const scale = 0.95 + (1 - 0.95) * norm;
          gsap.set(item.el, { scale, transformOrigin: 'center center' });
        });
      }
    };

    measure();
    ensureCoverage();

    gsap.ticker.add(tick);

    /* --- Scroll direction + velocity ------------------------------- */
    const scrollTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const dir = self.direction === 1 ? -1 : 1;
        targetDirection = dir;

        const vel = Math.abs(self.getVelocity() || 0);
        scrollVelocityBoost = Math.min(vel / 220, 10 * SPEED_MULTIPLIER) * dir;
      },
    });

    const handleResize = () => {
      measure();
      ensureCoverage();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      gsap.ticker.remove(tick);
      scrollTrigger.kill();
      window.removeEventListener('resize', handleResize);
      gsap.set(track, { clearProps: 'transform' });
    };
  }, [repeat]);

  return (
    <section
      aria-label="What we build"
      className="w-full select-none border-y border-[#333333]/15 bg-[#F8EEE8] py-6 sm:py-8"
      onMouseEnter={() => {
        slowRef.current = true;
      }}
      onMouseLeave={() => {
        slowRef.current = false;
      }}
    >
      <h2 className="sr-only">Our work in motion</h2>
      <div ref={viewportRef} className={styles.marqueeViewport}>
        <div ref={trackRef} className={styles.marqueeTrack}>
          {Array.from({ length: repeat }).map((_, setIdx) => (
            <div
              key={setIdx}
              data-marquee-set
              className={styles.marqueeSet}
              aria-hidden={setIdx > 0 ? 'true' : undefined}
            >
              {PHRASES.map((phrase, i) => (
                <span key={`${setIdx}-${i}`} data-marquee-item className={styles.marqueeItem}>
                  <span
                    className={`${styles.displaySection} whitespace-nowrap px-4 text-[#333333] sm:px-6`}
                  >
                    {phrase}
                  </span>
                  <span className="text-[#FF5400]" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
