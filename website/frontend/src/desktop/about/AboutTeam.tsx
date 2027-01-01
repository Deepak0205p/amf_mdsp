'use client';

import React, { useEffect, useRef, useState } from 'react';
import { teamData } from '@/data/team';
import styles from '@/common/styles/about.module.css';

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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-team-title-desktop"
      className="border-y border-[#171717]/[0.1] bg-[#FFFFFF] py-20"
    >
      <div className="mx-auto max-w-[1400px] px-10">
        <header className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className={`${styles.eyebrow} mb-3 text-[#C83E00]`}>
              The people behind the code
            </p>
            <h2
              id="about-team-title-desktop"
              className={`${styles.sectionHeading} text-[#171717]`}
            >
              Founding Team
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C524B]">
            Senior engineers and designers working directly on every build from kickoff to launch.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-7 lg:grid-cols-3">
          {teamData.map((member, index) => (
            <div
              key={member.name}
              style={{
                transitionDelay: visible ? `${index * 80}ms` : '0ms',
              }}
              className={`group flex h-full flex-col justify-between rounded-3xl border border-[#171717]/[0.1] bg-[#F8EEE8] p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#FF5400]/45 hover:bg-white hover:shadow-[0_20px_48px_-18px_rgba(200,62,0,0.2)] ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              <div>
                <div className="overflow-hidden rounded-2xl border border-[#171717]/[0.08]">
                  <div
                    className={`${styles.founderFrame} ${
                      AVATAR_VARIANTS[index % AVATAR_VARIANTS.length]
                    } transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    role="img"
                    aria-label={`Portrait placeholder for ${member.name}`}
                  >
                    <span className={styles.founderInitials} aria-hidden="true">
                      {initialsOf(member.name)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <h3 className="font-nichrome text-3xl uppercase leading-none text-[#171717]">
                    {member.name}
                  </h3>
                  <span className="rounded-full bg-[#FAE3E2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C83E00]">
                    {member.role}
                  </span>
                </div>
              </div>

              <ul
                className="mt-5 flex flex-wrap gap-2 border-t border-[#171717]/[0.08] pt-4"
                aria-label={`Skills of ${member.name}`}
              >
                {member.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-[#171717]/10 bg-white/80 px-3 py-1 text-xs font-medium text-[#333333]"
                  >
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
