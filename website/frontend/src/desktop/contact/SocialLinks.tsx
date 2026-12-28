'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/contact.module.css';

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLinksProps {
  label?: string;
  links: SocialLink[];
  delay?: number;
}

export function SocialLinksDesktop({ label = 'Elsewhere', links, delay = 0 }: SocialLinksProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-social-link]'));

      gsap.fromTo(
        root,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: 'back.out(1.5)',
          overwrite: 'auto',
        },
      );

      items.forEach((item, index) => {
        const start = delay + index * 0.12;

        gsap.fromTo(
          item,
          { opacity: 0, scale: 0.4, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            delay: start,
            ease: 'back.out(2.5)',
            transformOrigin: 'center center',
            overwrite: 'auto',
          },
        );

        const itemLabel = item.querySelector<HTMLElement>('[data-social-label]');
        if (itemLabel) {
          gsap.fromTo(
            itemLabel,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: start + 0.15,
              ease: 'back.out(1.6)',
              overwrite: 'auto',
            },
          );
        }
      });

      items.forEach((item) => {
        const arrow = item.querySelector<HTMLElement>('[data-social-arrow]');
        const itemLabel = item.querySelector<HTMLElement>('[data-social-label]');

        const handleEnter = () => {
          if (arrow) {
            gsap.set(arrow, { transformOrigin: 'center center' });
            gsap
              .timeline({ overwrite: 'auto' })
              .to(arrow, { rotation: -45, duration: 0.28, ease: 'power2.out' })
              .to(arrow, { rotation: 0, duration: 0.65, ease: 'elastic.out(1.15, 0.35)' });
            gsap.to(arrow, { scale: 1.1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
          }
          if (itemLabel) {
            gsap.to(itemLabel, { x: 6, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          }
        };

        const handleLeave = () => {
          if (arrow) {
            gsap.to(arrow, {
              rotation: 0,
              scale: 1,
              duration: 0.35,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          }
          if (itemLabel) {
            gsap.to(itemLabel, { x: 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          }
        };

        item.addEventListener('mouseenter', handleEnter);
        item.addEventListener('mouseleave', handleLeave);
        item.addEventListener('focusin', handleEnter);
        item.addEventListener('focusout', handleLeave);
      });
    }, root);

    return () => ctx.revert();
  }, [delay]);

  if (!links.length) return null;

  return (
    <nav
      ref={rootRef}
      aria-label={label}
      className={`border-y border-studio-charcoal/15 ${styles.socialNav}`}
    >
      <div className="flex flex-row items-center gap-6 py-6">
        <span className="block w-[42%] shrink-0 text-xs font-mono uppercase tracking-[0.18em] text-studio-charcoal/55">
          {label}
        </span>
        <ul className="flex flex-1 flex-wrap items-center justify-end gap-8">
          {links.map((link) => {
            const inner = (
              <>
                <span
                  className="transition-colors duration-300 group-hover:text-[#C83E00]"
                  data-social-label
                >
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  data-social-arrow
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </>
            );

            const cls =
              'group inline-flex items-center gap-2 text-lg font-medium text-studio-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]';

            return (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                    data-social-link
                  >
                    {inner}
                  </a>
                ) : (
                  <Link href={link.href} className={cls} data-social-link>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
