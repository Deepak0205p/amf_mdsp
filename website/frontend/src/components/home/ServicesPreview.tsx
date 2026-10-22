'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Sparkles, Palette } from 'lucide-react';
import { servicesData, type ServiceCategory } from '@/data/services';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES — two26.studio `.section-services`
 *
 *  - ONE scrubbed master timeline (scrub 1.2) between 'top 70%' and
 *    'bottom 70%'.
 *  - The orange path draws 0% -> 100% with ease 'none' across the whole
 *    scrub.
 *  - Each service layer is mapped evenly along the timeline:
 *      point     = index / (totalLayers - 1)
 *      startTime = max(0, point - 0.04)
 *  - The centre icon container literally expands from width 0 to its
 *    measured width (scale 0 -> 1, opacity 0 -> 1, 0.14s, back.out(3.5)).
 *  - The description paragraph pops (scale 0 -> 1, rotation 0 -> -5,
 *    opacity 0 -> 1, 0.14s, back.out(3.5)) 0.02s later.
 * -------------------------------------------------------------------------- */

const categoryIcon: Record<ServiceCategory, React.ReactNode> = {
  BUILD: <Code2 aria-hidden="true" />,
  AI: <Sparkles aria-hidden="true" />,
  CREATE: <Palette aria-hidden="true" />,
};

/** Winding orange path drawn behind the service rows (reference "services path"). */
const PATH_D =
  'M50 0 C 8 105 8 195 50 300 C 92 405 92 495 50 600 C 8 705 8 795 50 900 C 72 950 58 985 50 1000';

/** Reference per-layer step duration. */
const STEP_DURATION = 0.14;

export function ServicesPreview() {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const path = pathRef.current;
      const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-svc-row]'));

      /* --- 1. Initial states ---------------------------------------- */
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      }

      rows.forEach((row) => {
        const chip = row.querySelector<HTMLElement>('[data-svc-chip]');
        const bubble = row.querySelector<HTMLElement>('[data-svc-bubble]');
        const mobileCopy = row.querySelector<HTMLElement>('[data-svc-mobile]');

        if (chip) {
          // Measure the natural width BEFORE collapsing it.
          const naturalWidth =
            chip.getBoundingClientRect().width ||
            parseFloat(getComputedStyle(chip).width) ||
            64;
          chip.dataset.targetWidth = String(naturalWidth);
          chip.style.transformOrigin = 'center center';
          chip.style.willChange = 'transform, width, opacity';
          gsap.set(chip, {
            width: 0,
            borderWidth: 0,
            scale: 0,
            opacity: 0,
            overflow: 'hidden',
            margin: '0px',
          });
        }

        [bubble, mobileCopy].filter(Boolean).forEach((el) => {
          const node = el as HTMLElement;
          node.style.transformOrigin = 'center center';
          node.style.willChange = 'transform, opacity';
          gsap.set(node, { scale: 0, rotation: 0, opacity: 0 });
        });
      });

      /* --- 2. Master scrubbed timeline ------------------------------ */
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      // A. The path draws across the full scrub duration.
      if (path) {
        masterTl.to(
          path,
          {
            strokeDashoffset: 0,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }

      // B. Proximity expansion for every service layer.
      const totalLayers = rows.length;
      rows.forEach((row, index) => {
        const chip = row.querySelector<HTMLElement>('[data-svc-chip]');
        const bubble = row.querySelector<HTMLElement>('[data-svc-bubble]');
        const mobileCopy = row.querySelector<HTMLElement>('[data-svc-mobile]');

        const point = totalLayers > 1 ? index / (totalLayers - 1) : 0;
        const startTime = Math.max(0, point - 0.04);

        if (chip) {
          masterTl.to(
            chip,
            {
              width: () => parseFloat(chip.dataset.targetWidth || '0') || 0,
              borderWidth: '1px',
              scale: 1,
              opacity: 1,
              duration: STEP_DURATION,
              ease: 'back.out(3.5)',
            },
            startTime
          );
        }

        if (bubble) {
          masterTl.to(
            bubble,
            {
              scale: 1,
              rotation: -5,
              opacity: 1,
              duration: STEP_DURATION,
              ease: 'back.out(3.5)',
            },
            startTime + 0.02
          );
        }

        if (mobileCopy) {
          masterTl.to(
            mobileCopy,
            {
              scale: 1,
              rotation: -5,
              opacity: 1,
              duration: STEP_DURATION,
              ease: 'back.out(3.5)',
            },
            startTime + 0.02
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const displayServices = servicesData.slice(0, 6);

  return (
    <section
      ref={rootRef}
      aria-label="Services preview"
      className="w-full select-none overflow-hidden bg-[#F8EEE8] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={styles.sectionHead}>
          <p className={`${styles.eyebrow} ${styles.sectionEyebrowCorner}`}>
            Featured Capabilities
          </p>
          <h2 className={`${styles.displaySection} text-center text-[#333333]`}>
            What We Build
          </h2>
        </div>

        {/* Service rows along a winding orange path */}
        <div className="relative mt-14 sm:mt-20">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <svg
              className="h-full w-full"
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
              fill="none"
              focusable="false"
            >
              <path
                ref={pathRef}
                d={PATH_D}
                stroke="#FF5400"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                opacity="0.25"
              />
            </svg>
          </div>

          <div className="relative flex flex-col gap-12 sm:gap-16 lg:gap-24">
            {displayServices.map((service, idx) => {
              const flip = idx % 2 === 1;
              return (
                <div
                  key={service.slug}
                  data-svc-row
                  className={`${styles.svcRow} flex items-center gap-4 sm:gap-6 lg:gap-10 ${
                    flip ? 'lg:flex-row-reverse lg:text-right' : ''
                  }`}
                >
                  <span
                    data-svc-chip
                    className={styles.svcIconChip}
                    aria-hidden="true"
                  >
                    {categoryIcon[service.category]}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className={`${styles.eyebrow} text-[#FF5400]`}>{service.category}</p>
                    <h3
                      className={`${styles.displayService} mt-2 break-words text-[#FF5400] sm:mt-3`}
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors duration-300 hover:text-[#333333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5400]"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    {/* Mobile / tablet: plain text summary */}
                    <p
                      data-svc-mobile
                      className="mt-3 max-w-xl text-sm leading-relaxed text-[#333333]/80 lg:hidden"
                    >
                      {service.summary}
                    </p>
                  </div>

                  {/* Desktop: rotated white description bubble */}
                  <div className="hidden shrink-0 lg:block">
                    <span data-svc-bubble className={styles.svcBubble}>
                      {service.summary}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 flex justify-center sm:mt-24">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-black py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#F9E2E1] transition-transform duration-200 hover:scale-[1.03]"
          >
            <span>View All Services</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5400] text-[#FDF8F5] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
