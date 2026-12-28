'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { ContactHeroProps } from '@/desktop/contact/ContactHero';

export function ContactHeroMobile({
  eyebrow,
  lines,
  subline,
}: ContactHeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-mob-hero]', {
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
    <header ref={rootRef} className="relative pt-8">
      <div data-mob-hero className="mb-5">
        <span className="two26-pill-tag inline-flex min-h-[36px] items-center">
          {eyebrow}
        </span>
      </div>

      <h1
        data-mob-hero
        className="display-hero select-none text-[clamp(2.5rem,11.5vw,3.75rem)] leading-[0.95] text-studio-charcoal"
      >
        {lines.map((line, i) => (
          <span
            key={i}
            className={`block ${
              line.tone === 'orange' ? 'text-[#C83E00]' : 'text-studio-charcoal'
            }`}
          >
            {line.text}
          </span>
        ))}
      </h1>

      <p
        data-mob-hero
        className="mt-3 font-nichrome text-2xl font-bold uppercase leading-none text-studio-charcoal/45"
      >
        {subline}
      </p>
    </header>
  );
}
