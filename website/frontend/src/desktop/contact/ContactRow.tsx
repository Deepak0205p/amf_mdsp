'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowCircle } from '@/components/contact/ArrowCircle';
import { useKineticCharHover, useKineticCharReveal } from '@/components/contact/kinetic';
import styles from '@/common/styles/contact.module.css';

export interface ContactRowProps {
  label: string;
  value: string;
  href?: string;
  delay?: number;
}

export function ContactRowDesktop({ label, value, href, delay = 0 }: ContactRowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  const isMail = Boolean(href && href.startsWith('mailto:'));

  useKineticCharReveal(rootRef, delay + 0.25);
  useKineticCharHover(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const valueEl = valueRef.current;
    const arrowEl = arrowRef.current;
    const underlineEl = underlineRef.current;
    const startBorder = getComputedStyle(root).borderTopColor;
    const dur = (seconds: number) => (reduced ? 0 : seconds);

    const ctx = gsap.context(() => {
      if (!reduced) {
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
      }

      if (arrowEl) {
        gsap.set(arrowEl, { opacity: 0, scale: 0.4, x: -8 });
      }

      const handleEnter = () => {
        if (valueEl) {
          gsap.to(valueEl, { x: 8, duration: dur(0.45), ease: 'power3.out', overwrite: 'auto' });
        }
        if (arrowEl) {
          gsap.to(arrowEl, {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: dur(0.45),
            ease: 'back.out(2.5)',
            overwrite: 'auto',
          });
        }
        if (underlineEl) {
          gsap.to(underlineEl, {
            scaleX: 1,
            duration: dur(0.55),
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }
        gsap.to(root, {
          borderTopColor: 'rgba(51, 51, 51, 0.45)',
          borderBottomColor: 'rgba(51, 51, 51, 0.45)',
          duration: dur(0.35),
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const handleLeave = () => {
        if (valueEl) {
          gsap.to(valueEl, { x: 0, duration: dur(0.45), ease: 'power3.out', overwrite: 'auto' });
        }
        if (arrowEl) {
          gsap.to(arrowEl, {
            opacity: 0,
            scale: 0.4,
            x: -8,
            duration: dur(0.35),
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
        if (underlineEl) {
          gsap.to(underlineEl, {
            scaleX: 0,
            duration: dur(0.35),
            ease: 'power2.in',
            overwrite: 'auto',
          });
        }
        gsap.to(root, {
          borderTopColor: startBorder,
          borderBottomColor: startBorder,
          duration: dur(0.35),
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      root.addEventListener('mouseenter', handleEnter);
      root.addEventListener('mouseleave', handleLeave);
      root.addEventListener('focusin', handleEnter);
      root.addEventListener('focusout', handleLeave);

      return () => {
        root.removeEventListener('mouseenter', handleEnter);
        root.removeEventListener('mouseleave', handleLeave);
        root.removeEventListener('focusin', handleEnter);
        root.removeEventListener('focusout', handleLeave);
      };
    }, root);

    return () => ctx.revert();
  }, [delay]);

  const content = (
    <>
      <span className="block w-[42%] shrink-0 text-xs font-mono uppercase tracking-[0.18em] text-studio-charcoal/55">
        {label}
      </span>
      <span
        ref={valueRef}
        className={`block flex-1 text-right text-xl font-medium leading-snug text-studio-charcoal transition-colors duration-300 group-hover:text-[#C83E00] ${styles.rowValue}`}
      >
        {isMail
          ? value.split('').map((char, idx) => (
              <span key={idx} className={styles.emailChar} data-email-char>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))
          : value}
      </span>
      {href && (
        <span
          ref={arrowRef}
          className={`inline-flex shrink-0 ${styles.rowArrow}`}
          aria-hidden="true"
        >
          <ArrowCircle className="h-9 w-9" />
        </span>
      )}
    </>
  );

  return (
    <div
      ref={rootRef}
      className={`border-t border-studio-charcoal/15 last:border-b ${styles.rowRoot}`}
    >
      <span ref={underlineRef} className={styles.rowUnderline} aria-hidden="true" />
      {href ? (
        <Link
          href={href}
          className="group flex flex-row items-center gap-6 rounded-lg py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]"
        >
          {content}
        </Link>
      ) : (
        <div className="flex flex-row items-center gap-6 py-6">
          {content}
        </div>
      )}
    </div>
  );
}
