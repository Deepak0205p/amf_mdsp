'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { teamData } from '@/data/team';
import { prefersReducedMotion } from '@/components/about/motion';
import styles from '@/common/styles/about.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AVATAR_VARIANTS = [styles.founderA, styles.founderB, styles.founderC];

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 3);
}

export function AboutTeamMobile() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-mob-team-card]'));
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 18,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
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
      aria-labelledby="about-team-title-mobile"
      className="bg-studio-orange px-5 py-10"
    >
      <div className="mx-auto max-w-lg">
        <header className="mb-10 flex flex-col items-start gap-4">
          <span className="two26-pill-tag">The people behind the code</span>
          <h2
            id="about-team-title-mobile"
            className={`${styles.sectionHeading} text-studio-cream`}
          >
            Founding team
          </h2>
        </header>

        <div className="flex flex-col gap-10">
          {teamData.map((member, index) => (
            <div
              key={member.name}
              data-mob-team-card
              className="flex flex-col items-start"
            >
              <div className="w-full border-[5px] border-studio-cream shadow-[3px_4px_0_0_#000000]">
                <div
                  className={`${styles.founderFrame} ${
                    AVATAR_VARIANTS[index % AVATAR_VARIANTS.length]
                  }`}
                  role="img"
                  aria-label={`Portrait placeholder for ${member.name}`}
                >
                  <span className={styles.founderInitials} aria-hidden="true">
                    {initialsOf(member.name)}
                  </span>
                </div>
              </div>

              <h3 className={`${styles.teamName} mt-4 text-studio-cream`}>
                {member.name}
              </h3>

              <span className="two26-pill-tag mt-2">{member.role}</span>

              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`Skills of ${member.name}`}
              >
                {member.services.map((service) => (
                  <li key={service} className={styles.servicePill}>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
