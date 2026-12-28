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

const categoryIcon: Record<ServiceCategory, React.ReactNode> = {
  BUILD: <Code2 aria-hidden="true" />,
  AI: <Sparkles aria-hidden="true" />,
  CREATE: <Palette aria-hidden="true" />,
};

const PATH_D =
  'M50 0 C 8 105 8 195 50 300 C 92 405 92 495 50 600 C 8 705 8 795 50 900 C 72 950 58 985 50 1000';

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

      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      }

      rows.forEach((row) => {
        const chip = row.querySelector<HTMLElement>('[data-svc-chip]');
        const bubble = row.querySelector<HTMLElement>('[data-svc-bubble]');

        if (chip) {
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

        if (bubble) {
          bubble.style.transformOrigin = 'center center';
          bubble.style.willChange = 'transform, opacity';
          gsap.set(bubble, { scale: 0, rotation: 0, opacity: 0 });
        }
      });

      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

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

      const totalLayers = rows.length;
      rows.forEach((row, index) => {
        const chip = row.querySelector<HTMLElement>('[data-svc-chip]');
        const bubble = row.querySelector<HTMLElement>('[data-svc-bubble]');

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
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const displayServices = servicesData.slice(0, 6);

  return (
    <section
      ref={rootRef}
      aria-label="Services preview"
      className="w-full select-none overflow-hidden bg-[#F8EEE8] py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
        <div className={styles.sectionHead}>
          <p className={`${styles.eyebrow} ${styles.sectionEyebrowCorner}`}>
            Featured Capabilities
          </p>
          <h2 className={`${styles.displaySection} text-center text-[#333333]`}>
            What We Build
          </h2>
        </div>

        <div className="relative mt-10">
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

          <div className="relative flex flex-col gap-16 lg:gap-24">
            {displayServices.map((service, idx) => {
              const flip = idx % 2 === 1;
              return (
                <div
                  key={service.slug}
                  data-svc-row
                  className={`${styles.svcRow} flex items-center gap-6 lg:gap-10 ${
                    flip ? 'lg:flex-row-reverse lg:text-right' : ''
                  }`}
                >
                  <span data-svc-chip className={styles.svcIconChip} aria-hidden="true">
                    {categoryIcon[service.category]}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className={`${styles.eyebrow} text-[#C83E00]`}>{service.category}</p>
                    <h3 className={`${styles.displayService} mt-3 break-words text-[#C83E00]`}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors duration-300 hover:text-[#333333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]"
                      >
                        {service.title}
                      </Link>
                    </h3>
                  </div>

                  <div className="shrink-0">
                    <span data-svc-bubble className={styles.svcBubble}>
                      {service.summary}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-black py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#F0E3DA] transition-transform duration-200 hover:scale-[1.03]"
          >
            <span>View All Services</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5400] text-[#FFFFFF] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
