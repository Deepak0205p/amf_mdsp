'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PHRASES = [
  'MODERN SAAS PLATFORM',
  'REALTIME AI AUTOMATION',
  'FINTECH MOBILE SUITE',
  'HIGH-VOLUME E-COMMERCE',
  'CREATIVE STUDIO WEB',
];

const SPEED_LEVEL = 3;
const SPEED_MULTIPLIER = 1 + (SPEED_LEVEL - 1) * 0.3;
const BASE_SPEED = 1.5 * SPEED_MULTIPLIER;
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
    let targetDirection = -1;
    let currentDirection = -1;
    let scrollVelocityBoost = 0;

    const measure = () => {
      const sets = Array.from(track.querySelectorAll<HTMLElement>('[data-marquee-set]'));
      if (!sets.length) return;

      setWidth = sets[0].getBoundingClientRect().width;
      wrapperWidth = viewport.getBoundingClientRect().width;

      const trackRect = track.getBoundingClientRect();
      itemData = Array.from(track.querySelectorAll<HTMLElement>('[data-marquee-item]')).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          centre: rect.left - trackRect.left + rect.width / 2,
        };
      });
    };

    const ensureCoverage = () => {
      const sets = Array.from(track.querySelectorAll<HTMLElement>('[data-marquee-set]'));
      if (!sets.length) return;
      const firstWidth = sets[0].getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      if (firstWidth <= 0) return;
      const needed = Math.max(2, Math.ceil(viewportWidth / firstWidth) + 1);
      setRepeat((prev) => (prev === needed ? prev : needed));
    };

    const tick = () => {
      currentDirection += (targetDirection - currentDirection) * 0.06;
      scrollVelocityBoost *= 0.92;

      const hoverFactor = slowRef.current ? HOVER_SPEED_FACTOR : 1;
      const delta = BASE_SPEED * currentDirection * hoverFactor + scrollVelocityBoost;
      currentX += delta;

      if (setWidth > 0) {
        while (currentX <= -setWidth) currentX += setWidth;
        while (currentX > 0) currentX -= setWidth;
      }

      gsap.set(track, { x: currentX, force3D: true });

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
      className="w-full select-none border-y border-[#171717]/[0.12] bg-[#F8EEE8] py-8"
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
                    className={`${styles.displaySection} whitespace-nowrap px-6 text-[#333333]`}
                  >
                    {phrase}
                  </span>
                  <span className="text-[#C83E00]" aria-hidden="true">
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
