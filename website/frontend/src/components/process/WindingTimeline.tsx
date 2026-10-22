'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processData } from '@/data/process';
import { Search, Compass, PenTool, Code, Rocket, type LucideIcon } from 'lucide-react';
import { useMaskedLineReveal } from './reveal';
import styles from './process.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/** One icon chip per phase, in data order (01 → 05). */
const stepIcons: LucideIcon[] = [Search, Compass, PenTool, Code, Rocket];

type Point = { x: number; y: number };

type Geometry = { w: number; h: number; d: string; stroke: number };

const round1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Uniform Catmull-Rom → cubic Bézier, so the orange curve snakes smoothly
 * through the measured centre of every step entry — the reference behaviour:
 * one thick winding path that threads the giant display blocks (its x at each
 * block equals the block's centre, where the icon chip covers the crossing).
 */
function buildSmoothPath(points: Point[]): string {
  if (points.length < 2) return '';
  const tension = 6;
  let d = `M ${round1(points[0].x)} ${round1(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / tension;
    const cp1y = p1.y + (p2.y - p0.y) / tension;
    const cp2x = p2.x - (p3.x - p1.x) / tension;
    const cp2y = p2.y - (p3.y - p1.y) / tension;
    d += ` C ${round1(cp1x)} ${round1(cp1y)}, ${round1(cp2x)} ${round1(cp2y)}, ${round1(p2.x)} ${round1(p2.y)}`;
  }
  return d;
}

export function WindingTimeline() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLOListElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const headingRef = useMaskedLineReveal<HTMLDivElement>();

  const measure = useCallback(() => {
    const body = bodyRef.current;
    const layers = layersRef.current;
    if (!body || !layers) return;

    const w = body.clientWidth;
    const h = body.clientHeight;
    if (!w || !h) return;

    const items = Array.from(layers.querySelectorAll<HTMLElement>('[data-layer]'));
    if (!items.length) return;

    // Layout positions (offsetTop/offsetLeft), never transforms, so the curve
    // stays put while the chip / bubble pop-ins run. Each anchor sits on the
    // measured centre of its entry — path first, entries above it (z-index 2),
    // exactly how the reference layers its service blocks over the curve.
    const layersTop = layers.offsetTop;
    const layersLeft = layers.offsetLeft;
    const points: Point[] = [{ x: w * 0.9, y: 0 }];
    items.forEach((el) => {
      points.push({
        x: layersLeft + el.offsetLeft + el.offsetWidth / 2,
        y: layersTop + el.offsetTop + el.offsetHeight / 2,
      });
    });
    points.push({ x: w * 0.1, y: h });

    setGeometry({
      w,
      h,
      d: buildSmoothPath(points),
      stroke: Math.max(10, Math.round(w * 0.0115)),
    });
  }, []);

  // Re-measure on mount, on resize and whenever the block changes size
  // (font swap, breakpoint flip, bubble moving in/out of flow).
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return undefined;

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(body);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [measure]);

  // Scroll-driven path drawing + staggered entry / bubble reveals.
  //
  // Reference behaviour (two26 "Our Services" — services path script):
  //   • ONE master scrubbed timeline: trigger = the section, start 'top 70%',
  //     end 'bottom 70%', scrub 1.2, ease 'none'.
  //   • The curve draws 0% → 100% across the whole scrub.
  //   • Every layer is mapped evenly along that 0 → 1 progress
  //     (point = index / (total - 1)) and starts slightly early
  //     (startTime = max(0, point - 0.04)).
  //   • The ICON CONTAINER expands: width 0 → its measured natural width,
  //     scale 0 → 1, opacity 0 → 1 (duration 0.14, ease 'back.out(3.5)').
  //   • The description bubble pops: scale 0 → 1, rotation 0 → ∓5deg,
  //     opacity 0 → 1 (duration 0.14, ease 'back.out(3.5)').
  useEffect(() => {
    if (!geometry) return undefined;
    const body = bodyRef.current;
    if (!body) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const entries = Array.from(body.querySelectorAll<HTMLElement>('[data-layer]'));

    const ctx = gsap.context(() => {
      const path = drawRef.current;

      // Reduced motion — the curve stays fully drawn and every entry stays
      // visible (the CSS keeps the dash offset at 0 for that case).
      if (reduced) return;

      // A. Initial states — the icon container collapses to zero width and the
      //    bubble is collapsed + un-rotated, exactly like the reference.
      entries.forEach((entry) => {
        const chip = entry.querySelector<HTMLElement>('[data-chip]');
        if (chip) {
          const naturalWidth = chip.getBoundingClientRect().width;
          chip.dataset.targetWidth = String(naturalWidth);
          chip.style.transformOrigin = '50% 50%';
          chip.style.willChange = 'transform, width, opacity';
          gsap.set(chip, { width: 0, scale: 0, opacity: 0 });
        }

        const bubble = entry.querySelector<HTMLElement>('[data-bubble]');
        if (bubble) {
          bubble.style.transformOrigin = '50% 50%';
          bubble.style.willChange = 'transform, opacity';
          gsap.set(bubble, { scale: 0, rotation: 0, opacity: 0 });
        }
      });

      // B. Master scrubbed timeline (default scroller — Lenis drives the page).
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: body,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      // C. The curve draws 0% → 100% across the full scrub.
      if (path) {
        masterTl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
      }

      // D. Proximity expansions — evenly mapped along the scrub.
      const totalLayers = entries.length;
      entries.forEach((entry, index) => {
        const point = totalLayers > 1 ? index / (totalLayers - 1) : 0;
        const startTime = Math.max(0, point - 0.04);
        const stepDuration = 0.14;

        const chip = entry.querySelector<HTMLElement>('[data-chip]');
        if (chip) {
          masterTl.to(
            chip,
            {
              width: parseFloat(chip.dataset.targetWidth || '0'),
              scale: 1,
              opacity: 1,
              duration: stepDuration,
              ease: 'back.out(3.5)',
            },
            startTime,
          );
        }

        const bubble = entry.querySelector<HTMLElement>('[data-bubble]');
        if (bubble) {
          const isRight = entry.classList.contains(styles.layerRight);
          masterTl.to(
            bubble,
            {
              scale: 1,
              rotation: isRight ? 5 : -5,
              opacity: 1,
              duration: stepDuration,
              ease: 'back.out(3.5)',
            },
            startTime + 0.02,
          );
        }
      });
    }, body);

    return () => ctx.revert();
  }, [geometry]);

  return (
    <section className={styles.timelineSection} aria-labelledby="timeline-heading">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className={styles.sectionHead} ref={headingRef}>
          <span className="two26-pill-tag">Step by step</span>
          <div className={styles.sectionHeadRow}>
            <h2 id="timeline-heading" className={styles.sectionTitle} data-reveal-group>
              <span className={styles.revealMaskInline}>
                <span className={styles.revealLine} data-reveal-line>
                  Every step,
                </span>
              </span>{' '}
              <span className={styles.revealMaskInline}>
                <span className={`${styles.revealLine} ${styles.sectionTitleAccent}`} data-reveal-line>
                  in order
                </span>
              </span>
            </h2>
            <p className={styles.sectionLead}>
              Five phases, from discovery to ongoing support — with the scope, deliverables and timeline for
              each.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className={styles.timelineBody} ref={bodyRef}>
          {geometry ? (
            <svg
              className={styles.pathSvg}
              width={geometry.w}
              height={geometry.h}
              viewBox={`0 0 ${geometry.w} ${geometry.h}`}
              aria-hidden="true"
              focusable="false"
            >
              <path className={styles.ghostPath} d={geometry.d} strokeWidth={geometry.stroke} />
              {/* pathLength={1} normalises the dash maths: dasharray 1 = the whole
                  curve, so the scrubbed draw is a clean 1 → 0 offset. */}
              <path
                ref={drawRef}
                className={styles.drawnPath}
                d={geometry.d}
                pathLength={1}
                strokeWidth={geometry.stroke}
              />
            </svg>
          ) : null}

          <ol className={styles.layers} ref={layersRef}>
            {processData.map((step, index) => {
              const Icon = stepIcons[index] ?? Search;
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={step.number}
                  data-layer
                  className={`${styles.layer} ${isLeft ? styles.layerLeft : styles.layerRight}`}
                >
                  <article className={styles.entry}>
                    <div className={styles.entryHead}>
                      <span className={styles.chip} aria-hidden="true">
                        <span className={styles.chipIcon} data-chip>
                          <Icon size={20} strokeWidth={2.25} />
                        </span>
                      </span>
                      <span className={styles.number}>{step.number}</span>
                      <span className="two26-pill-tag">{step.phase}</span>
                      <span className={styles.duration}>{step.duration}</span>
                    </div>

                    <h3 className={styles.entryTitle}>{step.title}</h3>

                    <p className={styles.bubble} data-bubble>
                      {step.description}
                    </p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
