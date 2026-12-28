'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { teamData } from '@/data/team';
import { MaskedLine, prefersReducedMotion } from '@/components/about/motion';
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

export function AboutTeamDesktop() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (prefersReducedMotion()) return;

    const cleanupFns: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const headingLines = Array.from(root.querySelectorAll<HTMLElement>('[data-mask-line]'));
      if (headingLines.length) {
        gsap.set(headingLines, { y: '115%', opacity: 0 });
        gsap.to(headingLines, {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
      }

      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-team-card]'));

      cards.forEach((card, index) => {
        gsap.set(card, {
          opacity: 0,
          scale: 0.65,
          rotation: index % 2 === 0 ? -6 : 6,
          transformOrigin: 'center center',
        });
      });

      if (cards.length) {
        gsap.to(cards, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'back.out(2.2)',
          scrollTrigger: {
            trigger: root,
            start: 'top 85%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
      }

      cards.forEach((card) => {
        const frame = card.querySelector<HTMLElement>('[data-team-frame]');
        const portrait = card.querySelector<HTMLElement>('[data-team-portrait]');
        const name = card.querySelector<HTMLElement>('[data-team-name]');
        if (!frame) return;

        const handleEnter = () => {
          gsap.to(frame, {
            y: -6,
            boxShadow: '6px 8px 0 0 #000000',
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          if (portrait) {
            gsap.to(portrait, { scale: 1.06, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
          }
          if (name) {
            gsap.to(name, { x: 8, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
          }
        };

        const handleLeave = () => {
          gsap.killTweensOf(frame);
          if (portrait) gsap.killTweensOf(portrait);
          if (name) gsap.killTweensOf(name);

          gsap.to(frame, {
            y: 0,
            boxShadow: '3px 4px 0 0 #000000',
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          if (portrait) {
            gsap.to(portrait, { scale: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
          }
          if (name) {
            gsap.to(name, { x: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
          }
        };

        card.addEventListener('mouseenter', handleEnter);
        card.addEventListener('mouseleave', handleLeave);

        cleanupFns.push(() => {
          card.removeEventListener('mouseenter', handleEnter);
          card.removeEventListener('mouseleave', handleLeave);
          gsap.killTweensOf([frame, portrait, name].filter(Boolean) as HTMLElement[]);
        });
      });
    }, root);

    return () => {
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-team-title-desktop"
      className="bg-studio-orange py-12"
    >
      <div className="mx-auto max-w-[1400px] px-10">
        <header className="relative mb-20 flex flex-col gap-6">
          <span className="two26-pill-tag self-start lg:absolute lg:left-0 lg:top-1">
            The people behind the code
          </span>
          <MaskedLine
            className={`${styles.sectionHeading} mx-auto max-w-[9ch] text-center text-studio-cream`}
            lineClassName="text-studio-cream"
          >
            Founding team
          </MaskedLine>
        </header>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-3 lg:gap-8">
          {teamData.map((member, index) => (
            <div
              key={member.name}
              data-team-card
              className="flex h-full flex-col items-start"
            >
              <div
                data-team-frame
                className="w-full border-[6px] border-studio-cream shadow-[3px_4px_0_0_#000000]"
              >
                <div
                  data-team-portrait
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

              <h3
                data-team-name
                className={`${styles.teamName} mt-5 text-studio-cream`}
              >
                {member.name}
              </h3>

              <span className="two26-pill-tag mt-3">{member.role}</span>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Skills of ${member.name}`}>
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
