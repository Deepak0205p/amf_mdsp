'use client';

import React, { useEffect, useRef } from 'react';

// Deterministic fast hash returning [0, 1) so particles strictly reverse on scroll-up.
function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

const NOISE_MASK =
  'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 240 100%27 preserveAspectRatio=%27none%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.92%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27matrix%27 values=%271 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 3.6 -1.1%27/%3E%3C/filter%3E%3ClinearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%270%27 y2=%271%27%3E%3Cstop offset=%270%25%27 stop-color=%27white%27 stop-opacity=%271%27/%3E%3Cstop offset=%2742%25%27 stop-color=%27white%27 stop-opacity=%270.92%27/%3E%3Cstop offset=%2778%25%27 stop-color=%27white%27 stop-opacity=%270.45%27/%3E%3Cstop offset=%27100%25%27 stop-color=%27white%27 stop-opacity=%270%27/%3E%3C/linearGradient%3E%3Crect width=%27240%27 height=%27100%27 filter=%27url(%23n)%27/%3E%3Crect width=%27240%27 height=%27100%27 fill=%27url(%23g)%27 style=%27mix-blend-mode:multiply%27/%3E%3C/svg%3E")';

function isTransparent(color: string): boolean {
  if (!color || color === 'transparent') return true;
  if (color === 'rgba(0, 0, 0, 0)') return true;
  return /rgba\([^)]*,\s*0(?:\.0+)?\s*\)/.test(color);
}

/**
 * Scroll-position-driven, fully reversible particle disintegration along the
 * bottom edge of the fixed navbar.
 *
 * - Samples actual visible elements (headings, text, buttons, cards, images)
 *   crossing the navbar edge and renders tiny 1–2px particles in their own colors.
 * - Purely deterministic against scrollY so scrolling up reverses identically.
 * - Zero libraries, 60fps rAF-throttled, disabled for prefers-reduced-motion.
 */
export function ScrollParticleDisintegration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let bandHeight = width < 768 ? 78 : 96;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      bandHeight = width < 768 ? 78 : 96;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(bandHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleDraw();
    };

    let rafId: number | null = null;

    const draw = () => {
      rafId = null;
      ctx.clearRect(0, 0, width, bandHeight);

      if (window.scrollY < 4) return;

      const navBottom = bandHeight - 6;
      const elements = document.querySelectorAll(
        'main h1, main h2, main h3, main p, main a, main button, main img, main article, main li'
      );

      let totalParticles = 0;
      const MAX_PARTICLES = 600;

      for (let i = 0; i < elements.length && totalParticles < MAX_PARTICLES; i++) {
        const el = elements[i] as HTMLElement;
        const rect = el.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) continue;
        // Skip elements not currently overlapping the disintegration zone
        if (rect.bottom < 0 || rect.top > navBottom + 8) continue;

        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        const fg = style.color;
        const isImg = el.tagName === 'IMG';
        const color = isImg
          ? '#5C524B'
          : !isTransparent(bg)
            ? bg
            : fg || '#333333';

        // Overlap span inside the navbar disintegration zone
        const overlapTop = Math.max(0, rect.top);
        const overlapBottom = Math.min(navBottom, rect.bottom);
        const overlapHeight = Math.max(0, overlapBottom - overlapTop);
        if (overlapHeight < 1) continue;

        const density = Math.min(28, Math.max(6, Math.round((rect.width * overlapHeight) / 360)));

        for (let k = 0; k < density && totalParticles < MAX_PARTICLES; k++) {
          const seed = i * 97 + k * 13.37;
          const r1 = hash(seed);
          const r2 = hash(seed + 1.9);
          const r3 = hash(seed + 4.3);
          const r4 = hash(seed + 8.7);

          // Anchor point inside the element's crossing strip
          const baseX = rect.left + r1 * rect.width;
          const baseY = overlapTop + r2 * overlapHeight;

          // Deterministic progress [0..1]: 0 at navBottom, 1 at top edge
          const rawProgress = Math.max(0, Math.min(1, (navBottom - baseY) / navBottom));
          // Slightly fast ramp so disintegration kicks in briskly
          const progress = Math.min(1, Math.pow(rawProgress, 0.78) * 1.15);

          // Drift upward with slight horizontal scatter
          const driftY = progress * (18 + r3 * 36);
          const scatterX = (r4 - 0.5) * 28 * progress;

          const px = baseX + scatterX;
          const py = baseY - driftY;

          // Fully vanish before the top of the screen
          if (py <= 1 || px < -4 || px > width + 4) continue;

          const alpha = Math.pow(1 - progress, 1.4) * Math.min(1, py / 16);
          if (alpha <= 0.03) continue;

          const size = r3 > 0.55 ? 2 : 1.2;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillRect(px, py, size, size);
          totalParticles++;
        }
      }

      ctx.globalAlpha = 1;
    };

    const scheduleDraw = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('scroll', scheduleDraw, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleDraw);
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[78px] overflow-hidden md:h-[96px]"
    >
      {/* Stippled noise fade band so underlying DOM content breaks up visually into particles */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #F8EEE8 0%, rgba(248, 238, 232, 0.94) 38%, rgba(248, 238, 232, 0.42) 74%, rgba(248, 238, 232, 0) 100%)',
          WebkitMaskImage: NOISE_MASK,
          maskImage: NOISE_MASK,
          WebkitMaskSize: '240px 100%',
          maskSize: '240px 100%',
          WebkitMaskRepeat: 'repeat-x',
          maskRepeat: 'repeat-x',
        }}
      />
      <canvas ref={canvasRef} className="relative block h-full w-full" />
    </div>
  );
}
