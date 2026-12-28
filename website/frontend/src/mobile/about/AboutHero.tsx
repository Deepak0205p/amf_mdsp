'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { agencyData } from '@/data/agency';
import styles from '@/common/styles/about.module.css';
import { prefersReducedMotion } from '@/components/about/motion';

export function AboutHeroMobile() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-mob-fade]', {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-hero-title-mobile"
      className="relative overflow-hidden bg-studio-cream pt-20 pb-14 px-5"
    >
      <div className="mx-auto flex max-w-lg flex-col gap-6">
        <p
          data-mob-fade
          className={`${styles.eyebrow} text-studio-charcoal`}
        >
          About Amber Flow
        </p>

        <h1
          id="about-hero-title-mobile"
          data-mob-fade
          className="display-hero select-none text-[clamp(2.6rem,12vw,3.8rem)] leading-[0.95]"
        >
          <span className="block text-studio-charcoal">Small studio,</span>
          <span className="mt-1 block text-[#C83E00]">Big brand energy</span>
        </h1>

        <div data-mob-fade className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex min-h-[44px] items-center rounded-full bg-studio-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-studio-cream">
            Digital Studio
          </span>
          <span className="inline-flex min-h-[44px] items-center rounded-full bg-studio-orange px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-studio-cream">
            Independent
          </span>
        </div>

        <p
          data-mob-fade
          className="font-montreal text-lg leading-[1.45] text-studio-charcoal"
        >
          {agencyData.tagline}
        </p>

        <div data-mob-fade className="flex flex-col gap-2 text-xs uppercase tracking-[0.16em] text-studio-charcoal/75">
          <span>{agencyData.location}</span>
          <a
            href={`mailto:${agencyData.email}`}
            className="inline-flex min-h-[44px] items-center font-medium text-[#C83E00] underline underline-offset-4"
          >
            {agencyData.email}
          </a>
        </div>

        <div
          data-mob-fade
          className={`${styles.decor} ${styles.decorA} mt-2`}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
