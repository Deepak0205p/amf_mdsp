'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from '@/common/styles/home.module.css';

const TESTIMONIALS = [
  {
    quote:
      'Amber Flow completely transformed our technical infrastructure. Our Core Web Vitals jumped straight to 99/100, and our custom AI automation saved over 40 engineering hours every single week.',
    client: 'Aarav Sharma',
    role: 'CTO & Co-Founder',
    company: 'ApexFlow Technologies',
    outcome: '99/100 Web Vitals · 40h/wk Saved',
  },
  {
    quote:
      'Finding an engineering studio that writes pristine TypeScript without cutting corners on responsive aesthetics is rare. Amber Flow delivered ahead of deadline and with zero bugs.',
    client: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'Veloce Global',
    outcome: 'Ahead of Schedule · Zero Bugs',
  },
  {
    quote:
      "Their sub-second performance philosophy isn't just marketing—our mobile app launch converted 3.2× higher than our previous release. Remarkable attention to detail.",
    client: 'Rohan Varma',
    role: 'Founder',
    company: 'Kuro Digital',
    outcome: '3.2× Launch Conversion',
  },
] as const;

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
}

export function TestimonialsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [visible, setVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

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

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    const cleanups: Array<() => void> = [];

    cardRefs.current.forEach((card) => {
      if (!card) return;

      gsap.set(card, { transformPerspective: 900, transformOrigin: 'center center' });

      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);

        const rotateY = (px - 0.5) * 10;
        const rotateX = (0.5 - py) * 10;

        gsap.to(card, {
          rotateX,
          rotateY,
          y: -8,
          scale: 1.02,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const onLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'elastic.out(1, 0.42)',
          overwrite: 'auto',
        });
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);

      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        gsap.killTweensOf(card);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Client testimonials"
      className="w-full select-none bg-[#FFFFFF] px-6 py-12 lg:px-8 lg:py-16"
    >
      <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-3xl border border-[#FF5400]/20 bg-[linear-gradient(135deg,#FFF6F0_0%,#FAE3E2_48%,#F7CBB8_100%)] px-6 py-14 text-[#171717] shadow-[0_28px_70px_-28px_rgba(200,62,0,0.22)] lg:px-12 lg:py-16">
        {/* Ambient gradient glow orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#FF5400]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#FF8A4C]/25 blur-3xl"
        />

        {/* Header */}
        <div className="relative z-10 border-b border-[#171717]/[0.1] pb-8">
          <h2 className={`${styles.displaySection} text-[#171717]`}>
            What Founders Say
          </h2>
        </div>

        {/* 3-card physics + gradient spotlight deck */}
        <div
          className="relative z-10 mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {TESTIMONIALS.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <article
                key={item.client}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  transitionDelay: visible ? `${idx * 80}ms` : '0ms',
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 backdrop-blur-md transition-[opacity,border-color,background-color,box-shadow] duration-300 ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${
                  isHovered
                    ? 'border-[#FF5400]/55 bg-white/95 shadow-[0_24px_50px_-16px_rgba(200,62,0,0.28)]'
                    : isDimmed
                      ? 'border-white/50 bg-white/65 opacity-75'
                      : 'border-white/70 bg-white/85 shadow-[0_12px_32px_-16px_rgba(23,23,23,0.12)]'
                }`}
              >
                {/* Cursor-follow amber gradient spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 84, 0, 0.14), transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  <span
                    aria-hidden="true"
                    className="block font-nichrome text-4xl leading-none text-[#FF5400]"
                  >
                    &ldquo;
                  </span>

                  <blockquote className="mt-4">
                    <p className="text-[15px] leading-relaxed text-[#2A2623]">
                      {item.quote}
                    </p>
                  </blockquote>
                </div>

                <div className="relative z-10 mt-8 flex items-center gap-3.5 border-t border-[#171717]/[0.08] pt-5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-300 ${
                      isHovered
                        ? 'bg-[linear-gradient(135deg,#FF5400_0%,#C83E00_100%)] text-white'
                        : 'bg-[#F0E3DA] text-[#C83E00]'
                    }`}
                    aria-hidden="true"
                  >
                    {initialsOf(item.client)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#171717]">
                      {item.client}
                    </p>
                    <p className="truncate font-mono text-[11px] uppercase tracking-wider text-[#5C524B]">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
