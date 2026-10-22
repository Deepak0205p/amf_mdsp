'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { agencyData } from '@/data/agency';
import { LINE_STYLE, MASK_STYLE, MaskedLine, prefersReducedMotion } from './motion';
import styles from './about.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const MISSION = {
  eyebrow: 'Our Mission',
  heading: 'Built to help you grow',
  copy:
    'Slow websites, cluttered layouts, and fragile code hold good businesses back. Our mission is to build snappy, intuitive, and high-converting digital products that help you stand out, establish strong credibility, and win more customers.',
};

const RESPONSIBILITY = {
  eyebrow: 'Direct Responsibility',
  heading: '100% founder ownership',
  copy:
    'We never outsource your critical work to inexperienced third parties. Right from the opening Figma blueprints to high-speed database queries and final server launch, our founding engineers take complete personal responsibility.',
};

/**
 * Approach section — the reference's supporting-block layout
 * (eyebrow + big orange heading + paragraph beside a rounded media card),
 * adapted for Amber Flow's Mission / Direct Responsibility content, followed
 * by the reference's stacked "office rules" cards for agencyData.values.
 *
 * Entrances follow the reference's `.about-story-section` timeline
 * (two26.studio `initAboutStoryTeam`):
 *   tag      → opacity 0 → 1, y 16 → 0, 0.45s, power2.out
 *   heading  → y '115%' → '0%', 0.7s, stagger 0.08, back.out(1.7)
 *   copy     → y '115%' → '0%', 0.65s, stagger 0.06, power2.out
 *   media    → opacity 0 → 1, scale 0.65 → 1, rotation ∓6 → 0, 0.85s, back.out(2.2)
 * and the stacked value cards follow `.value-card`
 * (two26.studio `initValuesStack`): heading lines at 'top 72%' / 'top 75%'.
 */
export function AboutApproach() {
  const rootRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stack = stackRef.current;
    if (!root || !stack) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      /* ---------- Supporting blocks (reference story sections) ---------- */
      const blocks = Array.from(root.querySelectorAll<HTMLElement>('[data-story-block]'));

      blocks.forEach((block, index) => {
        const tag = block.querySelector<HTMLElement>('[data-story-tag]');
        const headingLines = Array.from(block.querySelectorAll<HTMLElement>('[data-mask-line]'));
        const copyLines = Array.from(block.querySelectorAll<HTMLElement>('[data-mask-copy]'));
        const media = block.querySelector<HTMLElement>('[data-story-media]');

        if (tag) gsap.set(tag, { opacity: 0, y: 16 });
        if (headingLines.length) gsap.set(headingLines, { y: '115%', opacity: 0 });
        if (copyLines.length) gsap.set(copyLines, { y: '115%', opacity: 0 });
        if (media) {
          gsap.set(media, {
            opacity: 0,
            scale: 0.65,
            rotation: index % 2 === 0 ? -6 : 6,
            transformOrigin: 'center center',
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });

        if (tag) tl.to(tag, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0);

        if (headingLines.length) {
          tl.to(
            headingLines,
            {
              y: '0%',
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: 'back.out(1.7)',
            },
            0.05
          );
        }

        if (copyLines.length) {
          tl.to(
            copyLines,
            {
              y: '0%',
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power2.out',
            },
            0.15
          );
        }

        if (media) {
          tl.to(
            media,
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.85,
              ease: 'back.out(2.2)',
            },
            0.1
          );
        }
      });

      /* ---------- Stacked value cards (reference value stack) ---------- */
      const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-value-card]'));

      cards.forEach((card, index) => {
        const headingLines = Array.from(card.querySelectorAll<HTMLElement>('[data-mask-line]'));
        const copyLines = Array.from(card.querySelectorAll<HTMLElement>('[data-mask-copy]'));

        if (headingLines.length) gsap.set(headingLines, { y: '115%', opacity: 0 });
        if (copyLines.length) gsap.set(copyLines, { y: '115%', opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: index === 0 ? 'top 72%' : 'top 75%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });

        if (headingLines.length) {
          tl.to(
            headingLines,
            {
              y: '0%',
              opacity: 1,
              duration: 0.7,
              stagger: 0.025,
              ease: 'back.out(1.7)',
            },
            0
          );
        }

        if (copyLines.length) {
          tl.to(
            copyLines,
            {
              y: '0%',
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'back.out(1.4)',
            },
            0.12
          );
        }

        // Synchronised progress rule
        const progress = card.querySelector<HTMLElement>('[data-value-progress]');
        if (progress) {
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 35%',
                scrub: 0.5,
              },
            }
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="How we work"
      className="bg-studio-cream pb-8 pt-4 sm:pb-16"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Block 1 — media card left / mission right */}
        <div
          data-story-block
          className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-14"
        >
          <div className="w-full md:w-1/2">
            <div
              data-story-media
              className={`${styles.decor} ${styles.decorB}`}
              aria-hidden="true"
            />
          </div>
          <div className="w-full md:w-1/2">
            <p data-story-tag className={`${styles.eyebrow} text-studio-charcoal`}>
              {MISSION.eyebrow}
            </p>
            <MaskedLine
              className={`${styles.storyHeading} mt-6 text-studio-orange`}
              lineClassName="text-studio-orange"
            >
              {MISSION.heading}
            </MaskedLine>
            <span style={MASK_STYLE} className="mt-6 block max-w-[46ch]">
              <span data-mask-copy style={LINE_STYLE} className="block text-base leading-relaxed text-studio-charcoal/85 sm:text-lg">
                {MISSION.copy}
              </span>
            </span>
          </div>
        </div>

        {/* Block 2 — responsibility left / media card right */}
        <div
          data-story-block
          className="mt-16 flex flex-col items-center gap-8 sm:mt-24 md:flex-row md:gap-14"
        >
          <div className="w-full md:order-2 md:w-1/2">
            <div
              data-story-media
              className={`${styles.decor} ${styles.decorA}`}
              aria-hidden="true"
            />
          </div>
          <div className="w-full md:order-1 md:w-1/2">
            <p data-story-tag className={`${styles.eyebrow} text-studio-charcoal`}>
              {RESPONSIBILITY.eyebrow}
            </p>
            <MaskedLine
              className={`${styles.storyHeading} mt-6 text-studio-orange`}
              lineClassName="text-studio-orange"
            >
              {RESPONSIBILITY.heading}
            </MaskedLine>
            <span style={MASK_STYLE} className="mt-6 block max-w-[46ch]">
              <span data-mask-copy style={LINE_STYLE} className="block text-base leading-relaxed text-studio-charcoal/85 sm:text-lg">
                {RESPONSIBILITY.copy}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Stacked value cards (reference "office rules" layout) */}
      <div className="mx-auto mt-20 max-w-[1400px] px-6 sm:mt-28 sm:px-10">
        <div ref={stackRef} className={styles.valueStack}>
          {agencyData.values.map((value, index) => (
            <article
              key={value.title}
              data-value-card
              className={styles.valueCard}
              style={{ top: `calc(5.5rem + ${index} * 1.25rem)` }}
            >
              <div data-value-progress className={styles.valueProgress} aria-hidden="true" />

              <p className={`${styles.eyebrow} text-studio-charcoal`}>
                Studio Principle {String(index + 1).padStart(2, '0')}
              </p>

              <div className="flex w-full flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
                <MaskedLine
                  className={`${styles.valueHeading} max-w-[11ch] text-studio-orange`}
                  lineClassName="text-studio-orange"
                >
                  {value.title}
                </MaskedLine>
                <span style={MASK_STYLE} className="block max-w-[48ch] md:max-w-[33%]">
                  <span
                    data-mask-copy
                    style={LINE_STYLE}
                    className="block text-sm font-medium leading-[1.4] text-studio-charcoal sm:text-base"
                  >
                    {value.description}
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
