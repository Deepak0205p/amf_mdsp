'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import ThreeHeroCanvas from '@/components/home/ThreeHeroCanvas';
import styles from '@/components/home/home.module.css';

const MARQUEE_PHRASES = [
  'AMBER FLOW',
  'SUB-SECOND PERFORMANCE',
  'NO TEMPLATES',
  'AI AUTOMATION',
  'CLEAN CODE ONLY',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPathRef = useRef<SVGPathElement>(null);
  const rightPathRef = useRef<SVGPathElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);
  const ribbonTextRef = useRef<SVGTextElement>(null);
  const ribbonTextPathRef = useRef<SVGTextPathElement>(null);
  const [ribbonSets, setRibbonSets] = useState(5);

  /**
   * Ribbon marquee — the reference's curved ribbon carries a continuously
   * running line of text. The text is measured at runtime so the loop can be
   * advanced by exactly one phrase-set: the content is periodic, so shifting
   * by that period is completely seamless (no visible jump).
   */
  useEffect(() => {
    const path = ribbonPathRef.current;
    const text = ribbonTextRef.current;
    const textPath = ribbonTextPathRef.current;
    if (!path || !text || !textPath) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let tween: gsap.core.Tween | null = null;
    let cancelled = false;

    const start = () => {
      if (cancelled) return;

      const pathLength = path.getTotalLength();
      const textLength = text.getComputedTextLength();
      if (!pathLength || !textLength) return;

      // The text must be long enough to always cover the whole curve.
      if (textLength < pathLength * 1.06) {
        setRibbonSets((n) => (n < 12 ? n + 1 : n));
        return;
      }

      const setLength = textLength / ribbonSets;
      const state = { offset: 0 };

      tween = gsap.to(state, {
        offset: -setLength,
        duration: Math.max(14, setLength / 26),
        ease: 'none',
        repeat: -1,
        onUpdate: () => {
          textPath.setAttribute('startOffset', String(state.offset));
        },
      });
    };

    const whenReady = () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(start).catch(start);
      } else {
        start();
      }
    };

    whenReady();

    const onResize = () => {
      tween?.kill();
      tween = null;
      textPath.setAttribute('startOffset', '0');
      start();
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      tween?.kill();
      window.removeEventListener('resize', onResize);
    };
  }, [ribbonSets]);

  useEffect(() => {
    const leftPath = leftPathRef.current;
    const rightPath = rightPathRef.current;
    const pills = pillsRef.current
      ? Array.from(pillsRef.current.querySelectorAll<HTMLElement>('.hero-pill'))
      : [];
    const lines = linesRef.current
      ? Array.from(linesRef.current.querySelectorAll<HTMLElement>('.hero-heading-line'))
      : [];
    const band = bandRef.current;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Setup path draw state
    [leftPath, rightPath].forEach((path) => {
      if (!path) return;
      const len = path.getTotalLength ? path.getTotalLength() : 1400;
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      gsap.set(path, { strokeWidth: 0 });
    });

    pills.forEach((p) => {
      gsap.set(p, { opacity: 0, scale: 0.4, y: 20, transformOrigin: 'center center' });
    });
    lines.forEach((l) => gsap.set(l, { y: '110%', opacity: 0 }));
    if (band) gsap.set(band, { clipPath: 'inset(14% 8% 14% 8% round 32px)', opacity: 0 });

    if (reduced) {
      pills.forEach((p) => gsap.set(p, { opacity: 1, scale: 1, y: 0 }));
      lines.forEach((l) => gsap.set(l, { y: '0%', opacity: 1 }));
      [leftPath, rightPath].forEach((path) => path && gsap.set(path, { strokeWidth: 26, strokeDashoffset: 0 }));
      if (band) gsap.set(band, { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.35, defaults: { ease: 'power2.out' } });

    // 1. Heading lines rise from mask (reference: line-by-line reveal)
    if (lines.length > 0) {
      tl.to(
        lines,
        { y: '0%', opacity: 1, duration: 0.9, stagger: 0.11, ease: 'back.out(1.3)' },
        0
      );
    }

    // 2. Black pills pop with rotation bounce
    if (pills.length > 0) {
      tl.to(
        pills,
        { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(2.2)' },
        0.4
      );
    }

    // 3. Squiggle paths draw in
    [leftPath, rightPath].forEach((path, idx) => {
      if (!path) return;
      tl.to(
        path,
        { strokeWidth: 26, strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' },
        0.25 + idx * 0.15
      );
    });

    // 4. Media band expands from rounded clip
    if (band) {
      tl.to(
        band,
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1, duration: 1.1, ease: 'power3.out' },
        0.55
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex w-full flex-col overflow-hidden bg-[linear-gradient(180deg,#FAE3E2_0%,#FAE3E2_62%,#F8EEE8_100%)] pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Decorative squiggle paths (reference hero-path-svg-left / right).
          Hidden on phones, where they would run straight through the headline.
          `overflow-visible` on the <svg> keeps the stroke from being sliced by
          the viewBox edge — the path bleeds off the page like the reference. */}
      <div className="pointer-events-none absolute left-0 top-[30%] z-0 hidden w-[170px] -translate-y-1/2 sm:block lg:w-[210px]">
        <svg viewBox="0 0 229 599" fill="none" className={`${styles.squiggle} overflow-visible`}>
          <path
            ref={leftPathRef}
            d="M33.502 584.112C104.502 557.112 147.911 474.964 143.002 393.612C139.502 335.612 106.002 281.612 59.0025 252.612C7.82072 221.032 -4.20053 385.572 52.5031 405.612C140.218 436.612 225.002 369.112 212.002 252.612C208.376 220.111 192.539 178.612 152.002 121.612C117.866 73.6124 42.0029 11.6124 42.0029 11.6124"
          />
        </svg>
      </div>
      <div className="pointer-events-none absolute right-0 top-[22%] z-0 hidden w-[220px] -translate-y-1/2 sm:block lg:w-[280px]">
        <svg viewBox="0 0 354 487" fill="none" className={`${styles.squiggle} overflow-visible`}>
          <path
            ref={rightPathRef}
            d="M250.687 12.2982C192.69 52.7982 114.69 199.814 245.687 315.798C376.684 431.783 364.19 140.889 235.187 83.2982C153.19 46.6926 54.8365 106.798 30.1893 172.298C-59.5565 410.798 277.687 471.798 277.687 471.798"
          />
        </svg>
      </div>

      {/* Hero text stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 sm:px-6">
        <div ref={pillsRef} className="relative w-full max-w-[64em] text-center">
          {/* Floating black pill tags overlapping the headline (reference hero-pill one/two/three).
              On phones they sit in the padding above/below the headline instead of
              cutting through the display type. */}
          <div
            className="hero-pill pointer-events-auto absolute left-[2%] top-3 z-20 sm:top-[30%] sm:left-[8%]"
            style={{ transform: 'rotate(-7deg)' }}
          >
            <span className={`${styles.pillBase} ${styles.pillBlack}`}>Independent Studio</span>
          </div>
          <div
            className="hero-pill pointer-events-auto absolute right-[2%] top-3 z-20 sm:top-[8%] sm:right-[22%]"
            style={{ transform: 'rotate(3deg)' }}
          >
            <span className={`${styles.pillBase} ${styles.pillBlack}`}>Engineering &amp; AI</span>
          </div>
          <div
            className="hero-pill pointer-events-auto absolute bottom-3 right-[2%] z-20 sm:bottom-[-6%] sm:right-[10%]"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <span className={`${styles.pillBase} ${styles.pillBlack}`}>Sub-Second Precision</span>
          </div>

          {/* Giant uppercase display headline in orange */}
          <div ref={linesRef} className="pb-14 pt-16 sm:pb-0 sm:pt-0">
            <h1 className={styles.displayHero}>
              {['WE ENGINEER', 'DIGITAL SPEED', 'THAT MATTERS'].map((line, i) => (
                <span key={line} className="-mt-[0.06em] block overflow-hidden pt-[0.06em]">
                  <span
                    className={`hero-heading-line block ${i === 2 ? 'text-[#333333]' : 'text-[#FF5400]'}`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>
        </div>

        {/* Subtext + CTA */}
        <div className="relative z-10 mt-10 max-w-2xl sm:mt-12">
          <p className="text-center text-base leading-relaxed text-[#333333] sm:text-lg">
            Independent digital engineering studio based in India. We design and build fast custom
            websites, mobile applications, and practical AI automations for ambitious brands
            worldwide.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-black py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#F9E2E1] transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>Let&apos;s Talk</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5400] text-[#FDF8F5] transition-transform duration-300 group-hover:rotate-45">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path
                    d="M1.46 8.54L8.54 1.47M3.06 1.29L8.54 1.47L8.71 6.95"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full bg-[#FDF8F5] px-6 py-2 text-sm font-medium text-[#333333] transition-colors duration-300 hover:bg-black hover:text-[#F9E2E1]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>

      {/* Large illustrative / 3D visual band beneath (reference hero-video-loop) */}
      <div ref={bandRef} className={`${styles.heroBand} z-10 mt-12 sm:mt-16`}>
        <div className={`${styles.bandBlob} ${styles.blobOne}`} aria-hidden="true" />
        <div className={`${styles.bandBlob} ${styles.blobTwo}`} aria-hidden="true" />
        <ThreeHeroCanvas />
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-6 sm:pb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#333333]/60 sm:text-xs">
            Interactive · Particle Field
          </p>
        </div>
      </div>

      {/* Curved orange marquee ribbon with running text (reference hero-marquee) */}
      <div className="relative z-10 -mt-[6vw] w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <path
              id="amber-hero-ribbon-curve"
              ref={ribbonPathRef}
              d="M-40 210C190 120 470 78 715 60C940 44 1170 52 1440 82"
              fill="none"
            />
            <mask id="amber-hero-ribbon-mask" maskUnits="userSpaceOnUse">
              <path
                d="M-40 210C190 120 470 78 715 60C940 44 1170 52 1440 82"
                stroke="#FFFFFF"
                strokeWidth="170"
                strokeLinecap="round"
                fill="none"
              />
            </mask>
          </defs>

          {/* Solid orange ribbon */}
          <path
            d="M-40 210C190 120 470 78 715 60C940 44 1170 52 1440 82"
            stroke="#FF5400"
            strokeWidth="120"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Text running along the curve */}
          <g mask="url(#amber-hero-ribbon-mask)">
            <text
              ref={ribbonTextRef}
              fill="#FFFFFF"
              fontSize="46"
              className={styles.ribbonText}
              dominantBaseline="central"
            >
              <textPath ref={ribbonTextPathRef} href="#amber-hero-ribbon-curve" startOffset="0">
                {Array.from({ length: ribbonSets })
                  .flatMap(() => MARQUEE_PHRASES.map((p) => `${p}  •`))
                  .join('   ')}
              </textPath>
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
