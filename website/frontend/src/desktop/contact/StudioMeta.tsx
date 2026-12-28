'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowCircle } from '@/components/contact/ArrowCircle';
import styles from '@/common/styles/contact.module.css';

export interface StudioMetaBlock {
  label: string;
  value: React.ReactNode;
  note?: string;
  href?: string;
}

export interface StudioMetaProps {
  blocks: StudioMetaBlock[];
}

export function StudioMetaDesktop({ blocks }: StudioMetaProps) {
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

      const dur = (seconds: number) => (reduced ? 0 : seconds);

      items.forEach((item) => {
        const arrow = item.querySelector<HTMLElement>('[data-meta-arrow]');
        if (!arrow) return;

        gsap.set(arrow, { opacity: 0, scale: 0.4, x: -8 });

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
            opacity: 0,
            scale: 0.4,
            x: -8,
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
      className="mt-10 border-t border-studio-charcoal/15"
    >
      <dl className="grid grid-cols-3">
        {blocks.map((block, i) => {
          const body = (
            <>
              <dt className="pt-6 text-xs font-mono uppercase tracking-[0.18em] text-studio-charcoal/55">
                {block.label}
              </dt>
              <dd className="mt-3 flex items-center gap-3 pb-6">
                <span className="text-xl font-medium leading-snug text-studio-charcoal transition-colors duration-300">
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
              className={`${styles.metaBlock} ${
                i > 0 ? 'border-l border-studio-charcoal/15 pl-8' : ''
              } ${i < blocks.length - 1 ? 'pr-8' : ''}`}
            >
              {block.href ? (
                <a
                  href={block.href}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E00]"
                >
                  {body}
                </a>
              ) : (
                body
              )}
              {block.note && (
                <p className="-mt-3 pb-6 text-xs text-studio-charcoal/50">{block.note}</p>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
