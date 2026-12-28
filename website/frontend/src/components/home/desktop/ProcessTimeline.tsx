'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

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

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });

        if (rule) {
          tl.to(rule, { scaleX: 1, duration: 0.85, ease: 'power3.out' }, 0);
        }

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
      className="w-full select-none bg-[#F8EEE8] py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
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

        <div className="mt-20">
          {processSteps.map((item) => (
            <div
              key={item.title}
              data-process-row
              className={`${styles.processRow} group grid grid-cols-12 items-start gap-x-6 gap-y-3 py-9 lg:gap-x-8`}
            >
              <span data-process-rule className={styles.processRule} aria-hidden="true" />

              <p
                data-process-number
                className={`${styles.processNumber} ${styles.displayMedium} col-span-1 text-[#C83E00]`}
                aria-hidden="true"
              >
                {item.step}
              </p>

              <h3 className={`${styles.processTitleMask} -mt-[0.06em] col-span-4 pt-[0.06em]`}>
                <span
                  data-process-title
                  className={`${styles.processTitleLine} ${styles.displayMedium} block text-[#333333] transition-colors duration-300 group-hover:text-[#C83E00]`}
                >
                  {item.title}
                </span>
              </h3>

              <p
                data-process-desc
                className={`${styles.processDesc} col-span-5 max-w-2xl text-base leading-relaxed text-[#333333]/75`}
              >
                {item.description}
              </p>

              <div
                className="col-span-2 justify-self-end"
                style={{ transform: 'rotate(-4deg)' }}
              >
                <span data-process-pill className={`${styles.pillBase} ${styles.pillBlack}`}>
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
