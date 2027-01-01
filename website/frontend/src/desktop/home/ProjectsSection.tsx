'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsData } from '@/data/projects';
import { MagneticCta } from '@/components/ui/MagneticCta';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const BRUSH_PATH =
  'M25.007 729.507C25.007 729.507 136.507 1065.7 290.007 969.007C506.711 832.495 -164.765 175.16 89.5069 44.5066C315.057 -71.3883 462.507 559.507 615.507 515.007C768.507 470.507 615.507 25.0068 615.507 25.0068';

const FG_BRUSH_PATH =
  'M25.002 153.857C25.002 153.857 151.002 -28.0122 236.002 40.3572C351.002 132.857 -86.2292 534.598 62.5019 617.857C173.257 679.857 466.502 -70.1428 646.002 40.3572C889.446 190.221 -74.3269 862.107 151.002 983.857C337.002 1084.36 526.502 453.148 665.002 551.357C803.502 649.566 415.502 926.187 501.002 983.857C586.502 1041.53 703.002 794.357 703.002 794.357';

const TARGET_STROKE_WIDTH = 1200;

interface HoverArt {
  brush: string;
  from: string;
  to: string;
}

const VG_HOVER_ART: HoverArt = {
  brush: '#F0E3DA',
  from: '#F0E3DA',
  to: '#241013',
};

function hoverArt(): HoverArt {
  return VG_HOVER_ART;
}

function coverStyle(id: string) {
  const palettes: Record<string, string> = {
    apexflow: 'linear-gradient(155deg, #141414 0%, #2a1206 55%, #FF5400 160%)',
    'kuro-ai': 'linear-gradient(155deg, #0d0d0d 0%, #3d1503 60%, #ff7a33 150%)',
    'veloce-mobile': 'linear-gradient(155deg, #1a0f0a 0%, #241013 55%, #F0E3DA 190%)',
    'luxe-commerce': 'linear-gradient(155deg, #101010 0%, #33200f 65%, #FF5400 175%)',
  };
  return palettes[id] ?? 'linear-gradient(155deg, #141414 0%, #FF5400 160%)';
}

function monogram(title: string) {
  return title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
}

export function ProjectsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const displayProjects = projectsData.slice(0, 3);

  useEffect(() => {
    const root = cardsRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-project-card]'));

      cards.forEach((card, index) => {
        const wrapper = card.parentElement as HTMLElement | null;
        if (!wrapper) return;

        const horizontalTilt = index % 2 === 0 ? -16 : 16;
        const zTilt = index % 2 === 0 ? -4 : 4;

        gsap.set(wrapper, {
          clipPath: 'inset(42.5% 42.5% 42.5% 42.5%)',
          borderRadius: '36px',
          overflow: 'hidden',
          willChange: 'clip-path, border-radius',
        });

        gsap.set(card, {
          scale: 1.45,
          rotationX: 25,
          rotationY: horizontalTilt,
          rotation: zTilt,
          transformPerspective: 800,
          transformOrigin: 'center center',
          willChange: 'transform',
        });

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });

        cardTl.to(
          wrapper,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            borderRadius: '0px',
            duration: 1.25,
            ease: 'power3.out',
          },
          0
        );

        cardTl.to(
          card,
          {
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            rotation: 0,
            duration: 1.25,
            ease: 'power3.out',
          },
          0
        );
      });

      cards.forEach((card) => {
        const fg = card.querySelector<SVGPathElement>('[data-brush-fg]');
        const maskBrush = card.querySelector<SVGPathElement>('[data-brush-mask]');
        const arrow = card.querySelector<SVGElement>('[data-card-arrow]');

        [fg, maskBrush].filter(Boolean).forEach((path) => {
          const el = path as SVGPathElement;
          const length = el.getTotalLength ? el.getTotalLength() : 2500;
          el.style.strokeDasharray = `${length}`;
          el.style.strokeDashoffset = `${length}`;
          el.style.strokeWidth = '0px';
        });

        const hoverTl = gsap.timeline({
          paused: true,
          defaults: { ease: 'power1.inOut' },
        });

        if (fg) {
          hoverTl.to(
            fg,
            {
              strokeDashoffset: 0,
              strokeWidth: TARGET_STROKE_WIDTH,
              duration: 0.95,
            },
            0
          );
        }

        if (maskBrush) {
          hoverTl.to(
            maskBrush,
            {
              strokeDashoffset: 0,
              strokeWidth: TARGET_STROKE_WIDTH,
              duration: 1.05,
            },
            0.35
          );
        }

        if (arrow) {
          gsap.set(arrow, {
            transformOrigin: 'center center',
            rotation: 0,
            scale: 1,
            willChange: 'transform',
          });

          hoverTl
            .to(
              arrow,
              {
                rotation: -45,
                duration: 0.28,
                ease: 'power2.out',
              },
              0
            )
            .to(
              arrow,
              {
                rotation: 0,
                duration: 0.65,
                ease: 'elastic.out(1.15, 0.35)',
              },
              0.28
            );
        }

        const handleEnter = () => {
          hoverTl.timeScale(1).play();
        };
        const handleMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          gsap.to(card, {
            rotateY: (px - 0.5) * 9,
            rotateX: (0.5 - py) * 9,
            y: -6,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };
        const handleLeave = () => {
          hoverTl.timeScale(1.3).reverse();
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.75,
            ease: 'elastic.out(1, 0.45)',
            overwrite: 'auto',
          });
        };

        card.addEventListener('mouseenter', handleEnter);
        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);

        cleanups.push(() => {
          card.removeEventListener('mouseenter', handleEnter);
          card.removeEventListener('mousemove', handleMove);
          card.removeEventListener('mouseleave', handleLeave);
          const hoverTargets: Element[] = [card];
          if (fg) hoverTargets.push(fg);
          if (maskBrush) hoverTargets.push(maskBrush);
          if (arrow) hoverTargets.push(arrow);
          gsap.killTweensOf(hoverTargets);
          hoverTl.kill();
        });
      });

      const endRoot = endRef.current;
      if (endRoot) {
        const lines = Array.from(endRoot.querySelectorAll<HTMLElement>('[data-project-line]'));
        const btn = endRoot.querySelector<HTMLElement>('[data-project-btn]');

        gsap.set(lines, { y: '115%', opacity: 0 });
        if (btn) {
          gsap.set(btn, {
            opacity: 0,
            scale: 0.4,
            y: 20,
            transformOrigin: 'center center',
          });
        }

        const masterTl = gsap.timeline({
          paused: true,
          scrollTrigger: {
            trigger: endRoot,
            start: 'top 80%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        });
        masterTl.timeScale(0.75);

        masterTl.to(
          lines,
          {
            y: '0%',
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'back.out(1.4)',
          },
          0
        );

        const totalLinesTime = lines.length * 0.12 + 0.5;
        const btnStart = totalLinesTime + 0.15;

        if (btn) {
          masterTl.to(
            btn,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'back.out(2.5)',
            },
            btnStart
          );
        }
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section aria-label="Featured projects" className="w-full select-none bg-[#F8EEE8] py-8 lg:py-10">
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
        <div className={styles.sectionHead}>
          <h2 className={`${styles.displaySection} text-center text-[#333333]`}>
            Projects Built With Precision
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="project-cards mt-5 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3 lg:gap-x-6"
        >
          {displayProjects.map((project) => {
            const art = hoverArt();
            const maskId = `amf-desktop-project-mask-${project.id}`;
            const gradId = `amf-desktop-project-grad-${project.id}`;

            return (
              <div key={project.id} className={styles.projectCardClipMask}>
                <article
                  data-project-card
                  data-cursor="View"
                  className={`project-card ${styles.projectCard} group flex w-full flex-col`}
                  aria-label={project.title}
                >
                  <div
                    className="relative h-[380px] w-full overflow-hidden rounded-3xl lg:h-[420px]"
                    style={{ backgroundColor: '#101010' }}
                  >
                    <div
                      className={styles.projectCover}
                      style={{ background: coverStyle(project.id) }}
                    >
                      <div className={styles.coverGrid} aria-hidden="true" />
                      <span className={styles.coverMonogram} aria-hidden="true">
                        {monogram(project.title)}
                      </span>
                    </div>

                    <svg
                      className={`${styles.projectBrush} ${styles.projectBrushForeground}`}
                      viewBox="0 0 728 1020"
                      preserveAspectRatio="xMidYMid slice"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        data-brush-fg
                        className={styles.projectFgBrush}
                        d={FG_BRUSH_PATH}
                        stroke={art.brush}
                        strokeWidth="0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <svg
                      className={`${styles.projectBrush} ${styles.projectBrushMasked}`}
                      viewBox="0 0 709 1012"
                      preserveAspectRatio="xMidYMid slice"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <defs>
                        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={art.from} />
                          <stop offset="100%" stopColor={art.to} />
                        </linearGradient>
                        <mask
                          id={maskId}
                          maskUnits="userSpaceOnUse"
                          x="-200"
                          y="-200"
                          width="1109"
                          height="1412"
                        >
                          <path
                            data-brush-mask
                            className={styles.projectMaskBrush}
                            d={BRUSH_PATH}
                            stroke="#FFFFFF"
                            strokeWidth="0"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </mask>
                      </defs>
                      <g mask={`url(#${maskId})`}>
                        <rect
                          x="-200"
                          y="-200"
                          width="1109"
                          height="1412"
                          fill={`url(#${gradId})`}
                        />
                        <text
                          className={styles.projectGhostMonogram}
                          x="354"
                          y="560"
                          textAnchor="middle"
                          transform="rotate(-12 354 560)"
                        >
                          {monogram(project.title)}
                        </text>
                      </g>
                    </svg>

                    <span className="absolute left-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#F0E3DA] backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-4">
                    <span className={styles.logoChip} aria-hidden="true">
                      {monogram(project.title)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className={`${styles.displaySmall} truncate text-[#333333]`}>
                        {project.title}
                      </h3>
                      <p className="mt-1 truncate text-sm font-medium uppercase tracking-wide text-[#C83E00]">
                        {project.category}
                      </p>
                    </div>
                    <span className={styles.arrowCircle} aria-hidden="true">
                      <svg data-card-arrow width="12" height="12" viewBox="0 0 10 10" fill="none">
                        <path
                          d="M1.46 8.54L8.54 1.47M3.06 1.29L8.54 1.47L8.71 6.95"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div ref={endRef} className="relative mt-12 flex flex-col items-center">
          <span data-project-btn className="inline-block">
            <MagneticCta href="/work" label="See all projects" />
          </span>
        </div>
      </div>
    </section>
  );
}
