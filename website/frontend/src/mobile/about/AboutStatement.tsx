'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { agencyData } from '@/data/agency';
import { prefersReducedMotion } from '@/components/about/motion';
import styles from '@/common/styles/about.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLS = ['Relentless Focus', 'Clean Architecture', 'No Mediocre Code'];

export function AboutStatementMobile() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-mob-stmt]', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Who we are"
      className="bg-studio-cream px-5 py-10"
    >
      <div className="mx-auto flex max-w-lg flex-col items-start gap-6">
        <p data-mob-stmt className={`${styles.eyebrow} text-studio-charcoal/70`}>
          Who we are
        </p>

        <p
          data-mob-stmt
          className="font-nichrome text-2xl uppercase leading-[1.18] tracking-tight text-studio-charcoal"
        >
          {agencyData.description}
        </p>

        <div data-mob-stmt className="flex flex-wrap gap-2.5 pt-2">
          {PILLS.map((label) => (
            <span
              key={label}
              className="inline-flex min-h-[44px] items-center rounded-full bg-studio-orange px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-studio-cream"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
