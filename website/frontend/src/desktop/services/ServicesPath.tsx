'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Cpu, Palette } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ServiceCategory, ServiceDetail } from '@/data/services';
import styles from '@/common/styles/ServicesPath.module.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  BUILD: 'Engineering & Apps',
  AI: 'AI & Autonomous Agents',
  CREATE: 'Design & Visual Systems',
};

const CATEGORY_ICONS: Record<ServiceCategory, LucideIcon> = {
  BUILD: Code2,
  AI: Cpu,
  CREATE: Palette,
};

function splitTitle(title: string): [string, string | null] {
  const words = title.trim().split(/\s+/);
  if (words.length === 1) return [words[0], null];
  return [words[0], words.slice(1).join(' ')];
}

function waypointX(i: number, variant: 'desktop' | 'mobile'): number {
  const leftSide = i % 2 === 0;
  if (variant === 'desktop') return leftSide ? 27 : 73;
  return leftSide ? 34 : 66;
}

function buildPathD(count: number, variant: 'desktop' | 'mobile'): string {
  const H = 100;
  const seg = H / count;
  const pts = Array.from({ length: count }, (_, i) => ({
    x: waypointX(i, variant),
    y: seg * (i + 0.5),
  }));
  const first = pts[0];
  const last = pts[count - 1];
  const startX = first.x < 50 ? Math.min(96, first.x + 20) : Math.max(4, first.x - 20);
  const endX = last.x < 50 ? Math.min(96, last.x + 16) : Math.max(4, last.x - 16);

  let d = `M ${startX.toFixed(2)} 0`;
  let prevX = startX;
  let prevY = 0;
  for (const p of pts) {
    const dy = (p.y - prevY) / 2;
    d += ` C ${prevX.toFixed(2)} ${(prevY + dy).toFixed(2)}, ${p.x.toFixed(2)} ${(p.y - dy).toFixed(2)}, ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    prevX = p.x;
    prevY = p.y;
  }
  const dyEnd = (H - prevY) / 2;
  d += ` C ${prevX.toFixed(2)} ${(prevY + dyEnd).toFixed(2)}, ${endX.toFixed(2)} ${(H - dyEnd).toFixed(2)}, ${endX.toFixed(2)} ${H}`;
  return d;
}

export interface ServicesPathProps {
  services: ServiceDetail[];
}

export const ServicesPath: React.FC<ServicesPathProps> = ({ services }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const count = services.length;

  const desktopD = useMemo(() => buildPathD(count, 'desktop'), [count]);
  const mobileD = useMemo(() => buildPathD(count, 'mobile'), [count]);
  const endpointStartX = useMemo(
    () => (waypointX(0, 'desktop') < 50 ? Math.min(96, waypointX(0, 'desktop') + 20) : Math.max(4, waypointX(0, 'desktop') - 20)),
    [],
  );
  const endpointEndX = useMemo(() => {
    const lastX = waypointX(Math.max(0, count - 1), 'desktop');
    return lastX < 50 ? Math.min(96, lastX + 16) : Math.max(4, lastX - 16);
  }, [count]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || count === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

    const ctx = gsap.context(() => {
      const paths = Array.from(stage.querySelectorAll<SVGPathElement>('[data-draw-path]'));
      const entries = Array.from(stage.querySelectorAll<HTMLElement>('[data-entry]'));

      paths.forEach((path) => gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 }));

      const masterTl = gsap.timeline({
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      if (paths.length > 0) {
        masterTl.to(paths, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
      }

      const total = entries.length;
      entries.forEach((entry, index) => {
        const chip = entry.querySelector<HTMLElement>('[data-chip]');
        const bubble = entry.querySelector<HTMLElement>('[data-bubble]');
        const point = total > 1 ? index / (total - 1) : 0;
        const startTime = Math.max(0, point - 0.04);

        if (chip) {
          const naturalWidth = chip.offsetWidth;
          chip.dataset.targetWidth = String(naturalWidth);

          gsap.set(chip, {
            width: 0,
            borderWidth: 0,
            scale: 0,
            opacity: 0,
            transformOrigin: 'center center',
          });

          if (isDesktop()) {
            entry.style.setProperty('--chip-w', `${naturalWidth}px`);
          } else {
            gsap.set(chip, { marginRight: naturalWidth });
          }

          masterTl.to(
            chip,
            {
              width: () => parseFloat(chip.dataset.targetWidth ?? '') || naturalWidth,
              borderWidth: '1px',
              marginRight: 0,
              scale: 1,
              opacity: 1,
              duration: 0.14,
              ease: 'back.out(3.5)',
            },
            startTime
          );
        }

        if (bubble) {
          masterTl.fromTo(
            bubble,
            { scale: 0, rotation: 0, opacity: 0 },
            {
              scale: 1,
              rotation: isDesktop() ? -5 : 0,
              opacity: 1,
              duration: 0.14,
              ease: 'back.out(3.5)',
            },
            startTime + 0.02
          );
        }
      });
    }, stage);

    const refreshOnLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshOnLoad);

    return () => {
      window.removeEventListener('load', refreshOnLoad);
      ctx.revert();
    };
  }, [count]);

  if (count === 0) return null;

  return (
    <div className={styles.stage} ref={stageRef}>
      <div className={styles.pathWrapDesktop} aria-hidden="true">
        <svg className={styles.pathSvg} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path
            d={desktopD}
            stroke="#FF5400"
            strokeOpacity="0.16"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            data-draw-path
            pathLength={1}
            d={desktopD}
            stroke="#FF5400"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className={styles.endpoint} style={{ left: `${endpointStartX}%`, top: '-0.35rem' }} />
        <span className={styles.endpoint} style={{ left: `${endpointEndX}%`, bottom: '-0.35rem' }} />
      </div>

      <div className={styles.pathWrapMobile} aria-hidden="true">
        <svg className={styles.pathSvg} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path
            d={mobileD}
            stroke="#FF5400"
            strokeOpacity="0.35"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            data-draw-path
            pathLength={1}
            d={mobileD}
            stroke="#FF5400"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <ol className={styles.list}>
        {services.map((service, index) => {
          const [first, second] = splitTitle(service.title);
          const Icon = CATEGORY_ICONS[service.category];
          const isLongTitle = service.title.length > 20;
          const desktopWaypoint = waypointX(index, 'desktop');
          const mobileWaypoint = waypointX(index, 'mobile');

          return (
            <li
              key={service.slug}
              className={styles.rowItem}
              style={
                {
                  '--wpd': `${desktopWaypoint}%`,
                  '--wp': `${mobileWaypoint}%`,
                  '--ty': `${((index + 0.5) / count) * 100}%`,
                } as React.CSSProperties
              }
            >
              <Link
                href={`/services/${service.slug}`}
                data-entry
                className={`${styles.entry} ${index % 2 === 1 ? styles.entryAlt : ''} ${isLongTitle ? styles.entrySm : ''}`}
                aria-label={`${service.title} — view service details`}
              >
                <span className={styles.num} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`${styles.name} ${styles.nameStart}`}>{first}</span>
                <span className={styles.chip} data-chip>
                  <Icon className={styles.chipIcon} />
                </span>
                {second && <span className={`${styles.name} ${styles.nameEnd}`}>{second}</span>}
                <span className={styles.bubble} data-bubble>
                  <span className={styles.bubbleText}>{service.summary}</span>
                  <span className={styles.bubbleMeta}>{CATEGORY_LABELS[service.category]}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default ServicesPath;
