'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { agencyData } from '@/data/agency';
import styles from '@/common/styles/about.module.css';
import {
  MaskedLine,
  REFERENCE,
  prefersReducedMotion,
  readCssRotation,
} from '@/components/about/motion';

export function AboutHeroDesktop() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (prefersReducedMotion()) return;

    let timeline: gsap.core.Timeline | null = null;
    let started = false;

    const ctx = gsap.context(() => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-line]'));
      const pills = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-pill]'));
      const pillLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-pill-text]'));
      const paths = Array.from(root.querySelectorAll<SVGPathElement>('[data-hero-path]'));
      const media = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-media]'));
      const copyLines = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-copy]'));

      gsap.set(lines, { y: '115%', opacity: 0 });

      pills.forEach((pill) => {
        const rotation = readCssRotation(pill);
        pill.dataset.rotation = String(rotation);
        gsap.set(pill, {
          opacity: 0,
          scale: 0.4,
          y: 20,
          rotation,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
          backfaceVisibility: 'hidden',
        });
      });

      gsap.set(pillLabels, { y: '105%', opacity: 0 });

      paths.forEach((path) => {
        const length = path.getTotalLength ? path.getTotalLength() : 1500;
        const originalStrokeWidth =
          parseFloat(path.getAttribute('stroke-width') || '') || 26;

        path.style.strokeLinecap = 'round';
        path.style.strokeLinejoin = 'round';
        path.dataset.originalStrokeWidth = String(originalStrokeWidth);

        path.style.strokeDasharray = String(length);
        path.style.strokeDashoffset = String(length);
        gsap.set(path, { strokeWidth: 0 });
      });

      gsap.set(media, { opacity: 0, clipPath: 'inset(14% 8% 14% 8% round 32px)' });
      gsap.set(copyLines, { y: '115%', opacity: 0 });

      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power2.out' } })
        .timeScale(0.75);
      timeline = tl;

      const eyebrow = root.querySelector<HTMLElement>('[data-hero-eyebrow]');
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          0.05
        );
      }

      if (lines.length) {
        tl.to(
          lines,
          {
            y: '0%',
            opacity: 1,
            duration: REFERENCE.heroHeading.duration,
            stagger: REFERENCE.heroHeading.stagger,
            ease: REFERENCE.heroHeading.ease,
          },
          0.1
        );
      }

      const totalLinesTime = lines.length ? lines.length * 0.12 + 0.5 : 1.2;

      if (pills.length) {
        tl.to(
          pills,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotation: (index: number, target: Element) =>
              parseFloat((target as HTMLElement).dataset.rotation || '0'),
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(2.2)',
          },
          0.3
        );

        if (pillLabels.length) {
          tl.to(
            pillLabels,
            {
              y: '0%',
              opacity: 1,
              duration: REFERENCE.pillLabel.duration,
              ease: REFERENCE.pillLabel.ease,
              stagger: 0.1,
            },
            0.45
          );
        }
      }

      paths.forEach((path, index) => {
        const startTime = totalLinesTime * 0.4 + index * 0.15;
        const originalStrokeWidth = parseFloat(path.dataset.originalStrokeWidth || '26');

        tl
          .to(
            path,
            {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            startTime
          )
          .to(
            path,
            {
              strokeWidth: originalStrokeWidth,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            startTime
          );
      });

      if (media.length) {
        tl.to(
          media,
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            duration: 1.1,
            ease: 'power3.out',
          },
          totalLinesTime * 0.45
        );
      }

      if (copyLines.length) {
        tl.to(
          copyLines,
          {
            y: '0%',
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'back.out(1.4)',
          },
          totalLinesTime * 0.5
        );
      }
    }, root);

    const play = () => {
      if (started) return;
      started = true;
      timeline?.play();
    };

    const loaderFinished = () =>
      document.body.dataset.two26LoaderDone === 'true' ||
      (window as unknown as { __two26LoaderDone?: boolean }).__two26LoaderDone === true;

    let fallbackTimer: number | undefined;
    let hardCapTimer: number | undefined;

    const loaderPresent = !!document.querySelector('.loader');

    if (loaderFinished() || !loaderPresent) {
      play();
    } else {
      window.addEventListener('two26:loaderComplete', play, { once: true });

      fallbackTimer = window.setInterval(() => {
        if (loaderFinished()) {
          window.clearInterval(fallbackTimer);
          play();
        }
      }, 1200);

      hardCapTimer = window.setTimeout(play, 5500);
    }

    return () => {
      window.removeEventListener('two26:loaderComplete', play);
      if (fallbackTimer) window.clearInterval(fallbackTimer);
      if (hardCapTimer) window.clearTimeout(hardCapTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="about-hero-title-desktop"
      className="relative overflow-hidden bg-studio-cream pt-40 pb-12"
    >
      <svg
        className="pointer-events-none absolute top-28 right-0 w-[300px] lg:w-[420px]"
        viewBox="0 0 400 560"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-hero-path
          className={styles.squigglePath}
          d="M300 545C300 545 95 520 25 380C-15 300 5 220 85 180C235 105 350 205 385 275C425 355 250 395 230 300C210 205 370 130 385 75"
          stroke="#FF5400"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-10">
        <p data-hero-eyebrow className={`${styles.eyebrow} text-studio-charcoal`}>
          About Amber Flow
        </p>

        <h1 id="about-hero-title-desktop" className="display-hero mt-6 w-full select-none">
          <MaskedLine
            lineAttr="data-hero-line"
            className="block"
            lineClassName="flex flex-wrap items-center justify-end gap-x-5 gap-y-3 text-studio-charcoal"
            lineStyle={{ display: 'flex' }}
          >
            Small studio,
            <span
              data-hero-pill
              aria-hidden="true"
              className={`${styles.pill} ${styles.pillRot3} tracking-normal normal-case`}
            >
              <span className={styles.pillTextMask}>
                <span data-hero-pill-text className={styles.pillText}>
                  Digital Studio
                </span>
              </span>
            </span>
          </MaskedLine>

          <MaskedLine
            lineAttr="data-hero-line"
            className="block mt-5"
            lineClassName="flex flex-wrap items-center gap-x-5 gap-y-3 text-[#C83E00]"
            lineStyle={{ display: 'flex' }}
          >
            <span
              data-hero-pill
              aria-hidden="true"
              className={`${styles.pill} ${styles.pillRotNeg7} tracking-normal normal-case`}
            >
              <span className={styles.pillTextMask}>
                <span data-hero-pill-text className={styles.pillText}>
                  Independent
                </span>
              </span>
            </span>
            <span className="max-w-[8ch]">Big brand energy</span>
          </MaskedLine>
        </h1>

        <div className="mt-10 flex flex-row items-center justify-between gap-12">
          <div data-hero-btm className="w-[56%]">
            <div
              data-hero-media
              className={`${styles.decor} ${styles.decorA}`}
              aria-hidden="true"
            />
          </div>

          <div data-hero-btm className="w-[40%]">
            <MaskedLine
              lineAttr="data-hero-copy"
              className="block"
              lineClassName="max-w-[28ch] font-montreal text-2xl leading-[1.35] text-studio-charcoal"
            >
              {agencyData.tagline}
            </MaskedLine>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.18em] text-studio-charcoal/70">
              <MaskedLine
                lineAttr="data-hero-copy"
                className="block"
                lineClassName="inline-block"
              >
                {agencyData.location}
              </MaskedLine>
              <MaskedLine
                lineAttr="data-hero-copy"
                className="block"
                lineClassName="inline-block text-[#C83E00]"
              >
                <span aria-hidden="true">•</span>
              </MaskedLine>
              <MaskedLine
                lineAttr="data-hero-copy"
                className="block"
                lineClassName="inline-block transition-colors hover:text-[#C83E00]"
              >
                <a href={`mailto:${agencyData.email}`}>{agencyData.email}</a>
              </MaskedLine>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
