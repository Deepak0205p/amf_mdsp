'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { agencyData } from '@/data/agency';
import styles from '@/components/home/home.module.css';
import footerStyles from './footer.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Manual line breaks for the closing statement. The reference splits the
 * heading into lines with SplitText; we hard-code the same break points
 * (and fall back to the raw tagline if the copy ever changes) so the
 * mask reveal never depends on a text-splitting plugin.
 */
const TAGLINE_LINES = [
  'Custom websites,',
  'mobile apps, and',
  'practical AI automations',
  'that actually help',
  'your business grow.',
];

const FOOTER_LINK_CLASS =
  'text-base font-medium text-[#FDF8F5] transition-opacity duration-300 hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDF8F5] motion-reduce:transition-none sm:text-lg';

/**
 * Splits a string into per-character spans so each glyph can be animated
 * independently (reference `.footer-link-char`).
 */
function KineticChars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((char, index) => (
        <span key={`${char}-${index}`} data-char="" className="inline-block">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

/**
 * Footer link with the reference's kinetic character hover: every glyph
 * pops to scale 1.14 with a random tilt and a hard text shadow, staggered
 * by 35ms, then settles back to the resting state.
 */
function KineticLink({
  href,
  mode = 'internal',
  className,
  children,
}: {
  href: string;
  /** 'internal' -> next/link, 'external' -> new tab, 'mailto' -> plain anchor. */
  mode?: 'internal' | 'external' | 'mailto';
  className?: string;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const chars = Array.from(root.querySelectorAll<HTMLElement>('[data-char]'));
    if (!chars.length) return;

    gsap.set(chars, {
      display: 'inline-block',
      transformOrigin: 'center center',
      scale: 1,
      rotation: 0,
      textShadow: '0px 0px 0px rgba(0,0,0,0)',
    });

    const handleEnter = () => {
      chars.forEach((char, idx) => {
        const randomTilt = gsap.utils.random(-7, 7);
        const charDelay = idx * 0.035;

        gsap.to(char, {
          scale: 1.14,
          rotation: randomTilt,
          textShadow:
            '0.4px 0.4px 0 currentColor, -0.4px -0.4px 0 currentColor, 0.4px -0.4px 0 currentColor, -0.4px 0.4px 0 currentColor',
          duration: 0.38,
          delay: charDelay,
          ease: 'back.out(1.8)',
          overwrite: 'auto',
          onComplete: () => {
            // gentle settle back to the clean resting state
            gsap.to(char, {
              scale: 1,
              rotation: 0,
              textShadow: '0px 0px 0px rgba(0,0,0,0)',
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });
      });
    };

    const handleLeave = () => {
      gsap.to(chars, {
        scale: 1,
        rotation: 0,
        textShadow: '0px 0px 0px rgba(0,0,0,0)',
        duration: 0.35,
        stagger: 0.018,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    root.addEventListener('mouseenter', handleEnter);
    root.addEventListener('mouseleave', handleLeave);

    return () => {
      root.removeEventListener('mouseenter', handleEnter);
      root.removeEventListener('mouseleave', handleLeave);
      gsap.killTweensOf(chars);
    };
  }, []);

  if (mode === 'external') {
    return (
      <a
        ref={rootRef as React.RefObject<HTMLAnchorElement | null>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  if (mode === 'mailto') {
    return (
      <a
        ref={rootRef as React.RefObject<HTMLAnchorElement | null>}
        href={href}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={rootRef as React.RefObject<HTMLAnchorElement | null>}
      href={href}
      className={className}
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);

  const mainMenu = [
    { label: 'Services', href: '/services' },
    { label: 'About Us', href: '/about' },
    { label: 'Process', href: '/process' },
    { label: 'Start Project', href: '/start-project' },
  ];

  const clientAccess: { label: string; href: string; external?: boolean }[] = [
    { label: 'Client Sign In', href: '/login' },
    { label: 'Create Account', href: '/signup' },
    { label: 'Team Portal', href: 'https://portal.amberflow.space', external: true },
    { label: 'Privacy Policy', href: '/privacy' },
  ];

  const taglineLines = TAGLINE_LINES.join(' ') === agencyData.tagline ? TAGLINE_LINES : [agencyData.tagline];

  // A) Closing statement — line-by-line reveal out of a mask.
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lines = Array.from(footer.querySelectorAll<HTMLElement>('[data-footer-line]'));
    if (!lines.length) return;

    // Reduced motion: the statement simply stays visible.
    if (prefersReducedMotion) return;

    gsap.set(lines, { y: '115%', opacity: 0 });

    const tween = gsap.to(lines, {
      y: '0%',
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: footer,
        start: 'top 80%',
        toggleActions: 'play none none none',
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // C) Elastic signature stretch — the footer's decorative band squashes
  // to 15% and stretches as the footer scrolls into view, then releases
  // into a springy elastic settle.
  useEffect(() => {
    const footer = footerRef.current;
    const band = bandRef.current;
    if (!footer || !band) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gsap.set(band, { scaleY: 0.15, transformOrigin: 'bottom center' });

    if (prefersReducedMotion) return;

    let hasBounced = false;

    const trigger = ScrollTrigger.create({
      trigger: footer,
      start: 'top bottom',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const vel = Math.abs(self.getVelocity() || 0);
        const velStretch = Math.min(vel / 1500, 0.25);

        if (self.progress >= 0.9) {
          if (!hasBounced) {
            hasBounced = true;
            gsap.killTweensOf(band);
            gsap.to(band, {
              scaleY: 1,
              duration: 1.4,
              ease: 'elastic.out(1.2, 0.35)',
              overwrite: 'auto',
            });
          }
        } else {
          hasBounced = false;

          const baseTarget =
            self.direction === 1
              ? 0.15 + self.progress * 1.15 + velStretch
              : 0.15 + self.progress * 0.95;

          const targetScaleY = Math.max(0.15, Math.min(baseTarget, 1.4));

          gsap.to(band, {
            scaleY: targetScaleY,
            duration: 0.1,
            ease: 'power1.out',
            overwrite: 'auto',
          });
        }
      },
      onLeave: () => {
        if (!hasBounced) {
          hasBounced = true;
          gsap.killTweensOf(band);
          gsap.to(band, {
            scaleY: 1,
            duration: 1.4,
            ease: 'elastic.out(1.2, 0.35)',
            overwrite: 'auto',
          });
        }
      },
      onLeaveBack: () => {
        hasBounced = false;
        gsap.killTweensOf(band);
        gsap.to(band, {
          scaleY: 0.15,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(band);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#FF5400] px-4 pb-8 pt-16 text-[#FDF8F5] sm:px-6 sm:pt-20 lg:px-8"
    >
      {/* Dot texture + bottom gradient (reference footer treatment) */}
      <div className={styles.footerTexture} aria-hidden="true" />
      <div className={styles.footerOverlay} aria-hidden="true" />

      {/* C) Elastic signature band — stretches as the footer scrolls in */}
      <div
        ref={bandRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-5 bg-[#FDF8F5]"
        style={{ transform: 'scaleY(0.15)', transformOrigin: 'bottom center' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Big closing line */}
        <div className="flex flex-col gap-8 border-b border-[#FDF8F5]/25 pb-12 sm:pb-16">
          <p className={`${styles.eyebrow} text-[#FDF8F5]/60`}>{agencyData.name}</p>
          <p className={`${styles.displayFooterLine} max-w-[24ch] text-[#FDF8F5]`}>
            {taglineLines.map((line, index) => (
              <span key={index} className={footerStyles.lineMask}>
                <span data-footer-line="" className={footerStyles.line}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          {/* Email us */}
          <div className="mt-2 flex flex-col gap-3">
            <p className={`${styles.eyebrow} text-[#FDF8F5]/60`}>Email us</p>
            <KineticLink
              href={`mailto:${agencyData.email}`}
              mode="mailto"
              className={`${styles.displayMedium} w-fit break-all text-[#FDF8F5] underline decoration-[#FDF8F5]/40 underline-offset-8 transition-colors duration-300 hover:text-black hover:decoration-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDF8F5] motion-reduce:transition-none`}
            >
              <KineticChars text={agencyData.email} />
            </KineticLink>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-3 sm:gap-8 sm:py-14">
          <div className="sm:col-span-1">
            <p className={`${styles.eyebrow} mb-5 text-[#FDF8F5]/60`}>Main Menu</p>
            <ul className="flex flex-col gap-3">
              {mainMenu.map((item) => (
                <li key={item.label}>
                  <KineticLink href={item.href} className={FOOTER_LINK_CLASS}>
                    <KineticChars text={item.label} />
                  </KineticLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1">
            <p className={`${styles.eyebrow} mb-5 text-[#FDF8F5]/60`}>Client Access</p>
            <ul className="flex flex-col gap-3">
              {clientAccess.map((item) => (
                <li key={item.label}>
                  <KineticLink
                    href={item.href}
                    mode={item.external ? 'external' : 'internal'}
                    className={FOOTER_LINK_CLASS}
                  >
                    <KineticChars text={item.label} />
                    {item.external && <span className="inline-block"> ↗</span>}
                  </KineticLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1">
            <p className={`${styles.eyebrow} mb-5 text-[#FDF8F5]/60`}>Studio</p>
            <p className="text-base font-medium leading-relaxed text-[#FDF8F5] sm:text-lg">
              {agencyData.location}
            </p>
          </div>
        </div>
      </div>

      {/* Rights row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-2 border-t border-[#FDF8F5]/25 pt-6 text-xs text-[#FDF8F5]/75 sm:flex-row sm:items-center sm:text-[0.75rem]">
        <p>© {year} Amber Flow Studio. All rights reserved.</p>
        <p>Local time: New Delhi (IST, UTC+5:30)</p>
      </div>
    </footer>
  );
}
