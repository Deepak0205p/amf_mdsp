'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES
 *
 * The reference (two26.studio) has no "process" section, so the home
 * process timeline reuses the reference's canonical scroll-reveal idiom —
 * the `.projects-end` master timeline:
 *
 *   masked line : y '115%' -> '0%', opacity 0 -> 1, 0.85s, stagger 0.12,
 *                 ease back.out(1.4)
 *   pill / chip : opacity 0 -> 1, scale 0.4 -> 1, y 20 -> 0, 0.55s,
 *                 ease back.out(2.5)
 *   inner text  : opacity 0 -> 1, y 15 -> 0, 0.5s, ease back.out(1.6)
 *
 * The thin rule draws itself in with a scaleX wipe (power3.out) and the
 * step number counts up from 00 to its value.
 * -------------------------------------------------------------------------- */

const processSteps = [
  {
    step: '01',
    title: 'ARCHITECTURE & STRATEGY',
    description:
      'Deep dive technical discovery, system architecture blueprints, and clean UI design tokens definition.',
    time: 'Week 1',
  },
  {
    step: '02',
    title: 'DESIGN & COMPONENT PROTOTYPING',
    description:
      'Building interactive high-fidelity prototypes, fluid animation timings, and visual design systems in Figma.',
    time: 'Week 2',
  },
  {
    step: '03',
    title: 'FULL-STACK ENGINEERING',
    description:
      'Next.js App Router integration, AI agent workflows setup, sub-100ms API endpoints, and QA testing.',
    time: 'Week 3–4',
  },
  {
    step: '04',
    title: 'LAUNCH & OPTIMIZATION',
    description:
      'Global CDN deployment, Core Web Vitals audit, speed optimization, and 30-day post-launch support.',
    time: 'Week 5',
  },
];

export function ProcessTimeline() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      /* --- Section heading: reference masked line reveal ------------ */
      const headingLines = Array.from(
        root.querySelectorAll<HTMLElement>('[data-process-heading-line]')
      );
      gsap.set(headingLines, { y: '115%', opacity: 0 });

      const headingTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
        },
      });
      headingTl.timeScale(0.75);
      headingTl.to(
        headingLines,
        {
          y: '0%',
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'back.out(1.4)',
        },
        0
      );

      /* --- Rows: rule wipe, counting number, masked title, copy ------ */
      const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-process-row]'));

      rows.forEach((row) => {
        const rule = row.querySelector<HTMLElement>('[data-process-rule]');
        const number = row.querySelector<HTMLElement>('[data-process-number]');
        const title = row.querySelector<HTMLElement>('[data-process-title]');
        const desc = row.querySelector<HTMLElement>('[data-process-desc]');
        const pill = row.querySelector<HTMLElement>('[data-process-pill]');

        if (rule) {
          gsap.set(rule, { scaleX: 0, transformOrigin: 'left center', opacity: 1 });
        }
        if (number) {
          gsap.set(number, {
            opacity: 0,
            scale: 0.4,
            y: 20,
            transformOrigin: 'center center',
          });
        }
        if (title) {
          gsap.set(title, { y: '115%', opacity: 0 });
        }
        if (desc) {
          gsap.set(desc, { opacity: 0, y: 15 });
        }
        if (pill) {
          gsap.set(pill, {
            opacity: 0,
            scale: 0.4,
            y: 20,
            transformOrigin: 'center center',
          });
        }

        const target = number
          ? parseInt(number.textContent?.trim() || '0', 10) || 0
          : 0;

        // Structural holder so the timeline can be read from inside its own
        // onUpdate callback without any self-reference.
        const timeRef: { get: () => number } = { get: () => 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            if (!number) return;
            // The counter runs inside the [0.05, 0.85] window of the row.
            const raw = Math.min(1, Math.max(0, (timeRef.get() - 0.05) / 0.8));
            const eased = 1 - Math.pow(1 - raw, 3);
            const value = Math.round(eased * target);
            number.textContent = String(value).padStart(2, '0');
          },
        });
        timeRef.get = () => tl.time();

        // Thin rule draws itself in from the left.
        if (rule) {
          tl.to(
            rule,
            { scaleX: 1, duration: 0.85, ease: 'power3.out' },
            0
          );
        }

        // Step number: fades in AND counts up from 00.
        if (number) {
          tl.to(
            number,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'back.out(2.5)',
            },
            0.05
          );
        }

        // Title rises out of its mask.
        if (title) {
          tl.to(
            title,
            {
              y: '0%',
              opacity: 1,
              duration: 0.85,
              ease: 'back.out(1.4)',
            },
            0.1
          );
        }

        // Description fades up.
        if (desc) {
          tl.to(
            desc,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'back.out(1.6)',
            },
            0.25
          );
        }

        // Timing pill pops in.
        if (pill) {
          tl.to(
            pill,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'back.out(2.5)',
            },
            0.35
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Our process"
      className="w-full select-none bg-[#F8EEE8] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={styles.sectionHead}>
          <p className={`${styles.eyebrow} ${styles.sectionEyebrowCorner}`}>Our Method</p>
          <h2 className={`${styles.displaySection} max-w-[16ch] text-center text-[#333333]`}>
            <span className={`${styles.lineMask} -mt-[0.06em] pt-[0.06em]`}>
              <span className={styles.lineInner} data-process-heading-line>
                From Blueprint To Deployment
              </span>
            </span>
          </h2>
        </div>

        {/* Thin-rule timeline rows */}
        <div className="mt-14 sm:mt-20">
          {processSteps.map((item) => (
            <div
              key={item.title}
              data-process-row
              className={`${styles.processRow} group grid grid-cols-1 items-start gap-x-6 gap-y-3 py-7 sm:py-9 lg:grid-cols-12 lg:gap-x-8`}
            >
              {/* Self-drawing thin rule */}
              <span
                data-process-rule
                className={styles.processRule}
                aria-hidden="true"
              />

              {/* Step number (counts up on reveal) */}
              <p
                data-process-number
                className={`${styles.processNumber} ${styles.displayMedium} text-[#FF5400] lg:col-span-1`}
                aria-hidden="true"
              >
                {item.step}
              </p>

              {/* Title (masked line reveal) */}
              <h3
                className={`${styles.processTitleMask} -mt-[0.06em] pt-[0.06em] lg:col-span-4`}
              >
                <span
                  data-process-title
                  className={`${styles.processTitleLine} ${styles.displayMedium} block text-[#333333] transition-colors duration-300 group-hover:text-[#FF5400]`}
                >
                  {item.title}
                </span>
              </h3>

              {/* Description */}
              <p
                data-process-desc
                className={`${styles.processDesc} max-w-2xl text-sm leading-relaxed text-[#333333]/75 sm:text-base lg:col-span-5`}
              >
                {item.description}
              </p>

              {/* Timing pill */}
              <div
                className="lg:col-span-2 lg:justify-self-end"
                style={{ transform: 'rotate(-4deg)' }}
              >
                <span
                  data-process-pill
                  className={`${styles.pillBase} ${styles.pillBlack}`}
                >
                  {item.time}
                </span>
              </div>
            </div>
          ))}
          <div className="border-b border-[rgba(51,51,51,0.22)]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
