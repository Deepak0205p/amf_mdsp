'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CONTRASTS = [
  {
    insteadOf: '4-week handoff chains',
    amberFlow: 'Direct builder access',
    detail: 'Talk straight to the engineers & designers shipping your product.',
  },
  {
    insteadOf: 'Recycled templates & bloat',
    amberFlow: '100% repo & IP ownership',
    detail: 'Custom code built from scratch, with zero proprietary lock-in.',
  },
  {
    insteadOf: 'Radio silence until launch',
    amberFlow: 'Weekly live staging builds',
    detail: 'Test real, clickable progress on a live URL every single week.',
  },
] as const;

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(section.querySelectorAll<HTMLElement>('.about-reveal'));

    if (reduced) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About Amber Flow"
      className="relative w-full overflow-hidden border-b border-[#171717]/[0.12] bg-[#F8EEE8] px-6 py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Bold editorial statement */}
        <div className="lg:col-span-5">
          <p className={`${styles.eyebrow} about-reveal mb-5 text-[#5C524B]`}>
            A bit about us
          </p>

          <h2 className="about-reveal font-nichrome text-[clamp(3.25rem,5.8vw,5.25rem)] uppercase leading-[0.9] tracking-normal text-[#171717]">
            Small Team.
            <span className="block text-[#C83E00]">Sharp Code.</span>
          </h2>

          <p className="about-reveal mt-6 max-w-md text-lg leading-relaxed text-[#333333]">
            No layers of account managers and no recycled templates. Just senior engineers and
            designers shipping fast digital products end to end.
          </p>
        </div>

        {/* Right: Warm editorial studio difference card */}
        <div className="about-reveal lg:col-span-7">
          <div className="rounded-3xl border border-[#171717]/[0.1] bg-white p-7 text-[#171717] shadow-[0_20px_50px_-24px_rgba(200,62,0,0.14)] sm:p-9">
            <div className="grid grid-cols-1 gap-2 border-b border-[#171717]/[0.08] pb-4 sm:grid-cols-12 sm:items-center sm:gap-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#5C524B] sm:col-span-5">
                Typical Agency
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C83E00] sm:col-span-7">
                Amber Flow
              </span>
            </div>

            <div className="divide-y divide-[#171717]/[0.08]">
              {CONTRASTS.map((row) => (
                <div
                  key={row.amberFlow}
                  className="group grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <div className="sm:col-span-5">
                    <span className="text-sm font-medium text-[#5C524B]/75 line-through decoration-[#5C524B]/45">
                      {row.insteadOf}
                    </span>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="font-nichrome text-2xl font-bold uppercase tracking-normal text-[#C83E00] transition-transform duration-300 ease-out group-hover:translate-x-1">
                      {row.amberFlow}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4A433E]">
                      {row.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/[0.08] pt-5">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5C524B]">
                Typical launch: <strong className="font-bold text-[#171717]">3–6 weeks</strong>
              </span>
              <Link
                href="/start-project"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#FF5400] hover:text-[#171717]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
