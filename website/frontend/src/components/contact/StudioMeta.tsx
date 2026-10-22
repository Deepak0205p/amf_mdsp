'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowCircle } from './ArrowCircle';
import styles from './contact.module.css';

interface StudioMetaBlock {
  label: string;
  value: React.ReactNode;
  /** Optional secondary line (e.g. studio name under the location). */
  note?: string;
  href?: string;
}

interface StudioMetaProps {
  blocks: StudioMetaBlock[];
}

/**
 * Reference's labeled block system: small uppercase label above a larger
 * value, separated by thin rules — used for studio facts (location,
 * office hours, availability).
 *
 * Motion (reference values): the blocks slide in like the contact rows —
 * opacity 0 / y 15 → opacity 1 / y 0, duration 0.7, stagger 0.08,
 * ease back.out(1.5) — and the orange arrow circle scales in on hover
 * (scale 0.4 → 1, duration 0.45, ease back.out(2.5)).
 */
export function StudioMeta({ blocks }: StudioMetaProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-meta-block]'));

      if (!reduced) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'back.out(1.5)',
            overwrite: 'auto',
          },
        );
      }

      // Reduced motion keeps the hover state, just without the tween.
      const dur = (seconds: number) => (reduced ? 0 : seconds);

      items.forEach((item) => {
        const arrow = item.querySelector<HTMLElement>('[data-meta-arrow]');
        if (!arrow) return;

        const isDesktop = () => window.matchMedia('(min-width: 640px)').matches;

        const setIdle = () => {
          if (isDesktop()) {
            gsap.set(arrow, { opacity: 0, scale: 0.4, x: -8 });
          } else {
            gsap.set(arrow, { opacity: 1, scale: 1, x: 0 });
          }
        };

        setIdle();

        const handleEnter = () => {
          gsap.to(arrow, {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: dur(0.45),
            ease: 'back.out(2.5)',
            overwrite: 'auto',
          });
        };

        const handleLeave = () => {
          gsap.to(arrow, {
            opacity: isDesktop() ? 0 : 1,
            scale: isDesktop() ? 0.4 : 1,
            x: isDesktop() ? -8 : 0,
            duration: dur(0.35),
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };

        item.addEventListener('mouseenter', handleEnter);
        item.addEventListener('mouseleave', handleLeave);
        item.addEventListener('focusin', handleEnter);
        item.addEventListener('focusout', handleLeave);
      });
    }, root);

    return () => ctx.revert();
  }, []);

  if (!blocks.length) return null;

  return (
    <section
      ref={rootRef}
      aria-label="Studio details"
      className="mt-14 border-t border-studio-charcoal/15 sm:mt-20"
    >
      <dl className="grid grid-cols-1 sm:grid-cols-3">
        {blocks.map((block, i) => {
          const body = (
            <>
              <dt className="pt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-studio-charcoal/55 sm:pt-6">
                {block.label}
              </dt>
              <dd className="mt-2 flex items-center gap-3 pb-5 sm:mt-3 sm:pb-6">
                <span className="text-lg font-medium leading-snug text-studio-charcoal transition-colors duration-300 sm:text-xl">
                  {block.value}
                </span>
                {block.href && (
                  <span className={`inline-flex shrink-0 ${styles.metaArrow}`} data-meta-arrow aria-hidden="true">
                    <ArrowCircle className="h-8 w-8" />
                  </span>
                )}
              </dd>
            </>
          );

          return (
            <div
              key={block.label}
              data-meta-block
              className={`border-b border-studio-charcoal/15 sm:border-b-0 ${styles.metaBlock} ${
                i > 0 ? 'sm:border-l sm:border-studio-charcoal/15 sm:pl-8' : ''
              } ${i < blocks.length - 1 ? 'sm:pr-8' : ''}`}
            >
              {block.href ? (
                <a
                  href={block.href}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange"
                >
                  {body}
                </a>
              ) : (
                body
              )}
              {block.note && (
                <p className="-mt-3 pb-5 text-xs text-studio-charcoal/50 sm:pb-6">{block.note}</p>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
