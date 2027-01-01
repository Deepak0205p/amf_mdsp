'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-line]'));
      const rises = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-rise]'));
      const rings = Array.from(root.querySelectorAll<HTMLElement>('[data-cta-ring]'));

      if (rings.length) {
        gsap.fromTo(
          rings,
          { scale: 0.82, opacity: 0.35 },
          {
            scale: 1.08,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1,
            },
          }
        );
      }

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

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReducedMotion || !finePointer) return;

    const fill = fillRef.current;
    const inner = innerRef.current;
    const content = contentRef.current;
    const arrow = arrowRef.current;

    let arrowLoop: gsap.core.Timeline | null = null;

    if (fill) gsap.set(fill, { transformOrigin: 'center center', scale: 0 });
    if (arrow) gsap.set(arrow, { transformOrigin: 'center center', rotation: 0 });

    const handleEnter = () => {
      if (fill) {
        gsap.to(fill, {
          scale: 10,
          duration: 0.55,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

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
      className="relative w-full select-none overflow-hidden border-t border-[#171717]/[0.1] bg-[#F8EEE8] px-6 py-20 lg:px-8 lg:py-24"
    >
      {/* Layered radial glow, dot-grid texture & orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(255, 84, 0, 0.13) 0%, rgba(250, 227, 226, 0.7) 48%, transparent 82%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage: 'radial-gradient(rgba(51, 51, 51, 0.18) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          WebkitMaskImage: 'radial-gradient(65% 65% at 50% 50%, #000 10%, transparent 100%)',
          maskImage: 'radial-gradient(65% 65% at 50% 50%, #000 10%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        data-cta-ring
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF5400]/[0.18]"
      />
      <div
        aria-hidden="true"
        data-cta-ring
        className="pointer-events-none absolute left-1/2 top-1/2 h-[740px] w-[740px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#171717]/[0.08]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-center gap-8 text-center">
        <h2 className={`${styles.displayHero} max-w-[14ch] text-[#333333]`}>
          <span className={`${styles.ctaLineMask} -mt-[0.06em] pt-[0.06em]`}>
            <span className={styles.ctaLine} data-cta-line>
              Okay, that&rsquo;s enough website.{' '}
              <span className="text-[#C83E00]">Let&rsquo;s talk.</span>
            </span>
          </span>
        </h2>

        <p data-cta-rise className="max-w-xl text-base leading-relaxed text-[#333333]/80">
          Tell us about your product, your timeline, or what you want to build. We&rsquo;ll get
          back to you with honest feedback within 24 hours.
        </p>

        <div className="mt-2 flex flex-col items-center gap-8">
          <span data-cta-rise className="inline-block">
            <Link
              ref={btnRef}
              href="/start-project"
              aria-label="Start a project with Amber Flow"
              className={`${styles.circleCta} ${styles.displaySmall}`}
            >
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
            href="mailto:hello@amberflow.space"
            data-cta-rise
            className={`${styles.pillBase} border border-[rgba(51,51,51,0.25)] text-[#333333] transition-colors duration-300 hover:border-[#FF5400] hover:text-[#C83E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E00]`}
          >
            hello@amberflow.space
          </a>
        </div>
      </div>
    </section>
  );
}
