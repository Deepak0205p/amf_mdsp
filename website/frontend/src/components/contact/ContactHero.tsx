'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './contact.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroLine {
  text: string;
  tone: 'orange' | 'charcoal';
  offset?: 'left' | 'right';
}

interface ContactHeroProps {
  eyebrow: string;
  lines: HeroLine[];
  subline: string;
  /**
   * 'chars' — the reference contact overlay's kinetic headline: every
   *           character pops in (scale + random tilt), then settles.
   * 'lines' — the reference section-heading treatment: each line lifts in
   *           from behind a mask (y 115% → 0%).
   */
  mode?: 'chars' | 'lines';
  /** Reference overlay wipe (orange serpentine stroke) on top of the page. */
  wipe?: boolean;
}

/* Reference timings (two26 contact overlay script). */
const CONTENT_START = 0.45;
const CHAR_STAGGER = 0.022;
const CHAR_POP_DURATION = 0.45;
const CHAR_SETTLE_DURATION = 0.6;

/** Reference kinetic character shadow (hard 4-way offset). */
const KINETIC_SHADOW =
  '0.4px 0.4px 0 currentColor, -0.4px -0.4px 0 currentColor, 0.4px -0.4px 0 currentColor, -0.4px 0.4px 0 currentColor';
const NO_SHADOW = '0px 0px 0px rgba(0,0,0,0)';

/**
 * Giant multi-line uppercase display headline with staggered entrance,
 * mirroring the reference contact overlay:
 * - tiny pill eyebrow
 * - short stacked headline lines with alternating left/right offsets
 * - 40%-opacity subline beneath ("or just say hello!" style)
 *
 * 'chars' mode reproduces the reference overlay open timeline exactly:
 *   • heading characters pop in one by one —
 *     opacity 0 / scale 0.5 → opacity 1 / scale 1.1 + random tilt (±6deg)
 *     with the hard kinetic shadow, duration 0.45, ease back.out(2),
 *     stagger 0.022 — then settle to scale 1 / rotation 0 / no shadow,
 *     duration 0.6, ease power2.out.
 *   • the paragraph line lifts from behind its mask —
 *     y 115% / opacity 0 → y 0% / opacity 1, duration 0.85, stagger 0.1,
 *     ease back.out(1.4).
 *   • the eyebrow pill pops in like the reference hero pill —
 *     opacity 0, scale 0.4, y 20 → opacity 1, scale 1, y 0,
 *     duration 0.55, ease back.out(2.5).
 *
 * 'lines' mode is the reference masked line reveal:
 *   y 115% / opacity 0 → y 0% / opacity 1, duration 0.8, stagger 0.1,
 *   ease back.out(1.6), ScrollTrigger { start: 'top 80%' }.
 */
export function ContactHero({
  eyebrow,
  lines,
  subline,
  mode = 'chars',
  wipe = false,
}: ContactHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  const readableText = lines.map((l) => l.text).join(' ');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const pill = root.querySelector<HTMLElement>('[data-hero-pill]');
      const paraLine = root.querySelector<HTMLElement>('[data-hero-para]');
      const chars = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-char]'));
      const revealLines = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-line]'));

      // A. The reference overlay wipe — the giant orange stroke that covers
      //    the screen pulls away and reveals the page (the reference's close
      //    motion: strokeDashoffset → full length, strokeWidth → 0,
      //    duration 0.45, ease power2.in).
      const wipeEl = wipeRef.current;
      const wipePath = wipeEl?.querySelector<SVGPathElement>('path') ?? null;
      if (wipeEl && wipePath) {
        const totalLen = wipePath.getTotalLength ? wipePath.getTotalLength() : 3000;
        // The dash maths is set straight on the element (unitless user units,
        // exactly like the reference) — GSAP only animates the offset.
        wipePath.style.strokeDasharray = String(totalLen);
        wipePath.style.strokeDashoffset = '0';
        wipePath.style.strokeWidth = '1600';
        gsap.to(wipePath, {
          strokeDashoffset: totalLen,
          strokeWidth: 0,
          duration: 0.45,
          ease: 'power2.in',
          delay: 0.1,
          onComplete: () => {
            wipeEl.style.display = 'none';
          },
        });
        // Safety net — the curtain never survives the reveal.
        window.setTimeout(() => {
          wipeEl.style.display = 'none';
        }, 2000);
      }

      // B. Eyebrow pill pop.
      if (pill) {
        gsap.set(pill, {
          opacity: 0,
          scale: 0.4,
          y: 20,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        });
        gsap.to(pill, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.55,
          ease: 'back.out(2.5)',
        });
      }

      if (mode === 'lines') {
        // C. Masked line reveal (reference section-heading treatment).
        if (revealLines.length) {
          gsap.set(revealLines, { y: '115%', opacity: 0 });
          gsap.to(revealLines, {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              toggleActions: 'play none none none',
              invalidateOnRefresh: true,
            },
          });
        }

        if (paraLine) {
          gsap.set(paraLine, { y: '115%', opacity: 0 });
          gsap.to(paraLine, {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              toggleActions: 'play none none none',
              invalidateOnRefresh: true,
            },
          });
        }
        return;
      }

      // D. Kinetic heading characters (reference overlay open timeline).
      if (chars.length) {
        gsap.set(chars, {
          opacity: 0,
          scale: 0.5,
          rotation: 0,
          textShadow: NO_SHADOW,
          transformOrigin: 'center center',
        });

        chars.forEach((char, idx) => {
          const randomTilt = gsap.utils.random(-6, 6);
          const charStart = CONTENT_START + 0.15 + idx * CHAR_STAGGER;

          gsap.to(char, {
            opacity: 1,
            scale: 1.1,
            rotation: randomTilt,
            textShadow: KINETIC_SHADOW,
            duration: CHAR_POP_DURATION,
            delay: charStart,
            ease: 'back.out(2)',
          });

          gsap.to(char, {
            scale: 1,
            rotation: 0,
            textShadow: NO_SHADOW,
            duration: CHAR_SETTLE_DURATION,
            delay: charStart + CHAR_POP_DURATION,
            ease: 'power2.out',
          });
        });
      }

      // E. Paragraph line — lifts from behind its mask.
      if (paraLine) {
        gsap.set(paraLine, { y: '115%', opacity: 0 });
        gsap.to(paraLine, {
          y: '0%',
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          delay: CONTENT_START + 0.3,
        });
      }
    }, root);

    return () => ctx.revert();
  }, [mode]);

  return (
    <header className="relative pt-8 sm:pt-12" ref={rootRef}>
      {/* Reference overlay curtain — the orange stroke pulls away on load. */}
      {wipe ? (
        <div className={styles.wipe} ref={wipeRef} aria-hidden="true">
          <svg
            className={styles.wipeSvg}
            viewBox="0 0 998 901"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M372.5 886C372.5 886 879.181 886 855 766.5C801.982 504.5 19.5 1042.52 19.5 646.5C19.5 316.5 952.535 583.56 978 318.5C1000 89.5 193.6 431.263 111 221C34.6544 26.6589 565 19 565 19"
              stroke="#FF5400"
              strokeWidth="1600"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ) : null}

      {/* Eyebrow pill tag */}
      <div className="mb-6 sm:mb-8">
        <span className={`two26-pill-tag ${styles.revealPill}`} data-hero-pill>
          {eyebrow}
        </span>
      </div>

      {/* Giant multi-line display headline */}
      <h1 className="display-hero select-none text-studio-charcoal">
        <span className="sr-only">{readableText}</span>
        <span aria-hidden="true" className="block">
          {lines.map((line, i) => {
            const offsetClass =
              line.offset === 'left'
                ? styles.offsetLeft
                : line.offset === 'right'
                  ? styles.offsetRight
                  : '';
            const toneClass =
              line.tone === 'orange' ? 'text-studio-orange' : 'text-studio-charcoal';

            if (mode === 'lines') {
              return (
                <span key={i} className={`block py-[0.02em] ${offsetClass}`}>
                  <span className={styles.revealMask}>
                    <span
                      className={`${styles.revealLine} ${toneClass}`}
                      data-reveal-line
                    >
                      {line.text}
                    </span>
                  </span>
                </span>
              );
            }

            return (
              <span key={i} className={`block py-[0.02em] ${offsetClass}`}>
                {line.text.split('').map((char, ci) => (
                  <span
                    key={ci}
                    className={`${styles.contactChar} ${toneClass}`}
                    data-hero-char
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            );
          })}
        </span>
      </h1>

      {/* "or just say hello!" style subline — reference paragraph opacity 0.4 */}
      <div className="overflow-hidden opacity-40">
        <p
          className={`font-nichrome font-bold uppercase leading-none text-studio-charcoal text-[clamp(1.5rem,4.5vw,3.375rem)] ${styles.offsetLeft} ${styles.revealLine} mt-3 sm:mt-4`}
          data-hero-para
        >
          {subline}
        </p>
      </div>
    </header>
  );
}
