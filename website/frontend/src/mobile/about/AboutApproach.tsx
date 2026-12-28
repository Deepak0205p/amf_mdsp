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

const STORY_BLOCKS = [
  {
    eyebrow: 'Our Mission',
    heading: 'Built to help you grow',
    copy:
      'Slow websites, cluttered layouts, and fragile code hold good businesses back. Our mission is to build snappy, intuitive, and high-converting digital products that help you stand out, establish strong credibility, and win more customers.',
    decorClass: styles.decorB,
  },
  {
    eyebrow: 'Direct Responsibility',
    heading: '100% founder ownership',
    copy:
      'We never outsource your critical work to inexperienced third parties. Right from the opening Figma blueprints to high-speed database queries and final server launch, our founding engineers take complete personal responsibility.',
    decorClass: styles.decorA,
  },
];

export function AboutApproachMobile() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-mob-reveal]'));
      items.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="How we work"
      className="bg-studio-cream px-5 pb-12 pt-4"
    >
      <div className="mx-auto flex max-w-lg flex-col gap-12">
        {STORY_BLOCKS.map((block) => (
          <div key={block.eyebrow} data-mob-reveal className="flex flex-col gap-5">
            <div className={`${styles.decor} ${block.decorClass}`} aria-hidden="true" />
            <p className={`${styles.eyebrow} text-studio-charcoal`}>{block.eyebrow}</p>
            <h2 className={`${styles.storyHeading} text-[#C83E00]`}>{block.heading}</h2>
            <p className="text-base leading-relaxed text-studio-charcoal/85">{block.copy}</p>
          </div>
        ))}

        <div className="mt-4 flex flex-col gap-4">
          {agencyData.values.map((value, index) => (
            <article
              key={value.title}
              data-mob-reveal
              className="rounded-2xl border border-studio-charcoal/15 bg-[#FFFFFF] p-6"
            >
              <p className={`${styles.eyebrow} text-studio-charcoal/70`}>
                Studio Principle {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-nichrome text-3xl uppercase leading-[1.02] text-[#C83E00]">
                {value.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-[1.5] text-studio-charcoal/85">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
