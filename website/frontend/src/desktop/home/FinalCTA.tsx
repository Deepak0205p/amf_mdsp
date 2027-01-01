'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const card = cardRef.current;
    if (!root || !card) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        const items = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-reveal]'));
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, root);

    if (prefersReduced || !finePointer) {
      return () => ctx.revert();
    }

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--cx', `${px}%`);
      card.style.setProperty('--cy', `${py}%`);
    };

    card.addEventListener('mousemove', onMove);
    return () => {
      card.removeEventListener('mousemove', onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Start a project"
      className="w-full select-none bg-[#F8EEE8] px-6 py-16 lg:px-8 lg:py-20"
    >
      <div
        ref={cardRef}
        className="relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-3xl bg-[linear-gradient(125deg,#1A1614_0%,#2A1912_52%,#5C230C_100%)] px-8 py-14 shadow-[0_32px_80px_-28px_rgba(23,23,23,0.5)] sm:px-12 lg:px-16 lg:py-20"
      >
        {/* Subtle dot matrix + cursor-follow amber spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(rgba(248, 238, 232, 0.28) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            WebkitMaskImage: 'radial-gradient(80% 80% at 70% 50%, #000 15%, transparent 100%)',
            maskImage: 'radial-gradient(80% 80% at 70% 50%, #000 15%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(560px circle at var(--cx, 78%) var(--cy, 50%), rgba(255, 84, 0, 0.24), transparent 70%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold split headline & readable subtext */}
          <div className="lg:col-span-7">
            <h2
              data-cta-reveal
              className="font-nichrome text-5xl uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-[4.5rem]"
              style={{ color: '#F8EEE8' }}
            >
              Okay, that&rsquo;s enough website.{' '}
              <span style={{ color: '#ff5400ff' }}>Let&rsquo;s talk.</span>
            </h2>

            <p
              data-cta-reveal
              className="mt-5 max-w-xl text-base leading-relaxed"
              style={{ color: 'rgba(248, 238, 232, 0.78)' }}
            >
              Tell us about your product, your timeline, or what you want to build. We&rsquo;ll
              get back to you within 24 hours.
            </p>
          </div>

          {/* Right: Action stack */}
          <div
            data-cta-reveal
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <div className="flex flex-wrap items-center gap-3.5 lg:justify-end">
              <Link
                href="/start-project"
                className="group/btn inline-flex items-center gap-3 rounded-full bg-[#FF5400] py-2.5 pl-6 pr-2.5 text-sm font-semibold uppercase tracking-wider text-[#171717] transition-all duration-200 hover:bg-white active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-[#F8EEE8] transition-transform duration-300 group-hover/btn:rotate-45">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              <a
                href="mailto:hello@amberflow.space"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3.5 text-sm font-medium text-[#F8EEE8] backdrop-blur-sm transition-colors duration-200 hover:border-[#FF5400] hover:text-[#FF5400]"
              >
                <Mail className="h-4 w-4 text-[#FF5400]" aria-hidden="true" />
                <span>hello@amberflow.space</span>
              </a>
            </div>

            <span
              className="font-mono text-xs uppercase tracking-wider"
              style={{ color: 'rgba(240, 227, 218, 0.6)' }}
            >
              Direct reply from founders within 24h
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
