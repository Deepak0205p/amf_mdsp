'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/components/home/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* --------------------------------------------------------------------------
 * REFERENCE VALUES — two26.studio `.cta-btn` + footer heading reveal
 *
 *  A) ORANGE FILL WIPE — the fill element scales 10x on enter
 *     (0.55s / power2.out) and shrinks back on leave (0.45s / power2.out).
 *  B) LOOPING ARROW BOUNCE — a looping timeline rotates the arrow to -25deg
 *     (0.22s / power2.out) and springs it back with back.out(2.5) (0.4s),
 *     repeating forever with a 0.2s delay.
 *  C) MAGNETIC FOLLOW + ELASTIC RETURN — the button follows the pointer by
 *     35% of the delta, the inner content by 15%, both at 0.3s /
 *     power2.out. On leave everything springs home with elastic.out(1.1, 0.4)
 *     over 0.8s.
 *
 *  The magnetic centre is the button's TRUE (untransformed) centre:
 *  `rect.left - currentX + rect.width / 2`, exactly like the reference.
 *
 *  HEADING — reference `.footer-heading`: masked line reveal, y '115%' ->
 *  '0%', opacity 0 -> 1, 0.8s, stagger 0.1, ease back.out(1.6), triggered at
 *  'top 80%'.
 * -------------------------------------------------------------------------- */

export function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  /* ------------------------------------------------------------------
   * Heading + supporting copy entrance
   * ---------------------------------------------------------------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-line]'));
      const rises = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-rise]'));

      gsap.set(lines, { y: '115%', opacity: 0 });
      if (rises.length) {
        gsap.set(rises, {
          opacity: 0,
          scale: 0.4,
          y: 20,
          transformOrigin: 'center center',
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        lines,
        {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.6)',
        },
        0
      );

      if (rises.length) {
        tl.to(
          rises,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'back.out(2.5)',
          },
          0.2
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  /* ------------------------------------------------------------------
   * Round orange CTA — the reference `.cta-btn` behaviours, inlined
   * ---------------------------------------------------------------- */
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Touch devices never get a reliable "hover" — keep the button static.
    if (prefersReducedMotion || !finePointer) return;

    const fill = fillRef.current;
    const inner = innerRef.current;
    const content = contentRef.current;
    const arrow = arrowRef.current;

    let arrowLoop: gsap.core.Timeline | null = null;

    if (fill) gsap.set(fill, { transformOrigin: 'center center', scale: 0 });
    if (arrow) gsap.set(arrow, { transformOrigin: 'center center', rotation: 0 });

    const handleEnter = () => {
      // A) black fill wipe over the orange button
      if (fill) {
        gsap.to(fill, {
          scale: 10,
          duration: 0.55,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      // B) looping arrow bounce
      if (arrow) {
        gsap.set(arrow, { transformOrigin: 'center center' });
        if (arrowLoop) arrowLoop.kill();

        arrowLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
        arrowLoop
          .to(arrow, {
            rotation: -25,
            duration: 0.22,
            ease: 'power2.out',
          })
          .to(arrow, {
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(2.5)',
          });
      }

      // Hover scale on the content (the button itself is owned by the
      // magnetic tween, so it must not carry a competing CSS transform).
      if (content) {
        gsap.to(content, {
          scale: 1.06,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleMove = (event: MouseEvent) => {
      // C) magnetic follow, measured from the button's TRUE centre
      const rect = btn.getBoundingClientRect();
      const currentX = Number(gsap.getProperty(btn, 'x')) || 0;
      const currentY = Number(gsap.getProperty(btn, 'y')) || 0;

      const originCenterX = rect.left - currentX + rect.width / 2;
      const originCenterY = rect.top - currentY + rect.height / 2;

      const deltaX = event.clientX - originCenterX;
      const deltaY = event.clientY - originCenterY;

      gsap.to(btn, {
        x: deltaX * 0.35,
        y: deltaY * 0.35,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      if (inner) {
        gsap.to(inner, {
          x: deltaX * 0.15,
          y: deltaY * 0.15,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleLeave = () => {
      if (arrowLoop) {
        arrowLoop.kill();
        arrowLoop = null;
      }

      if (arrow) {
        gsap.to(arrow, {
          rotation: 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto',
      });

      if (inner) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto',
        });
      }

      if (content) {
        gsap.to(content, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (fill) {
        gsap.to(fill, {
          scale: 0,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    btn.addEventListener('mouseenter', handleEnter);
    btn.addEventListener('mousemove', handleMove);
    btn.addEventListener('mouseleave', handleLeave);

    return () => {
      btn.removeEventListener('mouseenter', handleEnter);
      btn.removeEventListener('mousemove', handleMove);
      btn.removeEventListener('mouseleave', handleLeave);
      if (arrowLoop) arrowLoop.kill();
      const targets: Element[] = [btn];
      if (fill) targets.push(fill);
      if (inner) targets.push(inner);
      if (content) targets.push(content);
      if (arrow) targets.push(arrow);
      gsap.killTweensOf(targets);
      gsap.set(targets, { clearProps: 'transform' });
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Start a project"
      className="w-full select-none bg-[#F8EEE8] px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center gap-10 text-center sm:gap-12">
        <p className={styles.eyebrow}>Next Step</p>

        <h2 className={`${styles.displayHero} max-w-[14ch] text-[#333333]`}>
          <span className={`${styles.ctaLineMask} -mt-[0.06em] pt-[0.06em]`}>
            <span className={styles.ctaLine} data-cta-line>
              Okay, that&rsquo;s enough website.{' '}
              <span className="text-[#FF5400]">Let&rsquo;s talk.</span>
            </span>
          </span>
        </h2>

        <p
          data-cta-rise
          className="max-w-xl text-sm leading-relaxed text-[#333333]/80 sm:text-base"
        >
          Tell us about your product, your timeline, or what you want to build. We&rsquo;ll get
          back to you with honest feedback within 24 hours.
        </p>

        <div className="mt-2 flex flex-col items-center gap-6 sm:gap-8">
          {/* Big orange circular CTA */}
          <span data-cta-rise className="inline-block">
            <Link
              ref={btnRef}
              href="/start-project"
              aria-label="Start a project with Amber Flow"
              className={`${styles.circleCta} ${styles.displaySmall}`}
            >
              {/* Black fill circle — scaled 10x on hover (reference fill wipe) */}
              <span ref={fillRef} className={styles.circleCtaFill} aria-hidden="true" />

              <span ref={innerRef} className={styles.circleCtaInner}>
                <span ref={contentRef} className={styles.circleCtaContent}>
                  <span>Start a Project</span>
                  <span ref={arrowRef} className="inline-flex" aria-hidden="true">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </span>
              </span>
            </Link>
          </span>

          <a
            href="mailto:amberflow2026@gmail.com"
            data-cta-rise
            className={`${styles.pillBase} border border-[rgba(51,51,51,0.25)] text-[#333333] transition-colors duration-300 hover:border-[#FF5400] hover:text-[#FF5400] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]`}
          >
            amberflow2026@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
