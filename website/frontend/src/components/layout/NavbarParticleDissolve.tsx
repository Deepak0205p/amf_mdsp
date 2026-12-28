'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = ['#FF5400', '#C83E00', '#171717', '#333333', '#5C524B'];

/**
 * Scroll-driven particle dissolve along the navbar bottom edge.
 * As content scrolls upward behind the navbar buttons, a soft fade band
 * dissolves the text while warm editorial particles break away and float up.
 */
export function NavbarParticleDissolve() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const HEIGHT = 112;
    let width = window.innerWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];
    let lastScrollY = window.scrollY;
    let rafId: number | null = null;
    let running = false;

    const spawnFromContent = (scrollDelta: number) => {
      const bandTop = window.innerWidth < 768 ? 36 : 44;
      const bandBottom = window.innerWidth < 768 ? 82 : 100;
      const speedBoost = Math.min(2.4, Math.abs(scrollDelta) * 0.04);

      const candidates = document.querySelectorAll(
        'main h1, main h2, main h3, main p, main li, main button, main a, main span'
      );

      let spawned = 0;
      const maxPerEvent = 32;

      for (let idx = 0; idx < candidates.length && spawned < maxPerEvent; idx++) {
        const el = candidates[idx] as HTMLElement;
        if (!el.textContent || !el.textContent.trim()) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        // Only spawn from content actually crossing the navbar dissolve edge
        if (rect.bottom < bandTop || rect.top > bandBottom) continue;

        const color = window.getComputedStyle(el).color || '#333333';
        const sampleCount = Math.min(4, Math.max(1, Math.round(rect.width / 160)));
        const yEdge = Math.max(bandTop, Math.min(bandBottom, rect.top + Math.min(18, rect.height * 0.5)));

        for (let s = 0; s < sampleCount && spawned < maxPerEvent; s++) {
          if (particles.length > 260) particles.shift();
          const x = rect.left + Math.random() * rect.width;
          const y = yEdge + (Math.random() - 0.5) * 14;
          particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 2.2,
            vy: -(0.7 + Math.random() * 1.8 + speedBoost),
            size: 1.2 + Math.random() * 2.2,
            life: 0,
            maxLife: 18 + Math.random() * 22,
            color,
          });
          spawned++;
        }
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, HEIGHT);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife || p.y < -8) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.9;
        const size = p.size * (1 - progress * 0.55);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, size, size);
      }

      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (currentY > 10 && Math.abs(delta) > 0.5) {
        spawnFromContent(delta);
        ensureLoop();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[112px] overflow-hidden"
    >
      {/* Stippled noise dissolve band that breaks passing text visually into fine grain */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #F8EEE8 0%, rgba(248, 238, 232, 0.92) 38%, rgba(248, 238, 232, 0.45) 72%, rgba(248, 238, 232, 0) 100%)',
          WebkitMaskImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 112%27 preserveAspectRatio=%27none%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27matrix%27 values=%271 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 3.2 -1.0%27/%3E%3C/filter%3E%3ClinearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%270%27 y2=%271%27%3E%3Cstop offset=%270%25%27 stop-color=%27white%27 stop-opacity=%271%27/%3E%3Cstop offset=%2750%25%27 stop-color=%27white%27 stop-opacity=%270.85%27/%3E%3Cstop offset=%27100%25%27 stop-color=%27white%27 stop-opacity=%270%27/%3E%3C/linearGradient%3E%3Crect width=%27200%27 height=%27112%27 filter=%27url(%23n)%27/%3E%3Crect width=%27200%27 height=%27112%27 fill=%27url(%23g)%27 style=%27mix-blend-mode:multiply%27/%3E%3C/svg%3E")',
          maskImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 112%27 preserveAspectRatio=%27none%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27matrix%27 values=%271 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 3.2 -1.0%27/%3E%3C/filter%3E%3ClinearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%270%27 y2=%271%27%3E%3Cstop offset=%270%25%27 stop-color=%27white%27 stop-opacity=%271%27/%3E%3Cstop offset=%2750%25%27 stop-color=%27white%27 stop-opacity=%270.85%27/%3E%3Cstop offset=%27100%25%27 stop-color=%27white%27 stop-opacity=%270%27/%3E%3C/linearGradient%3E%3Crect width=%27200%27 height=%27112%27 filter=%27url(%23n)%27/%3E%3Crect width=%27200%27 height=%27112%27 fill=%27url(%23g)%27 style=%27mix-blend-mode:multiply%27/%3E%3C/svg%3E")',
          WebkitMaskSize: '200px 112px',
          maskSize: '200px 112px',
          WebkitMaskRepeat: 'repeat-x',
          maskRepeat: 'repeat-x',
        }}
      />
      <canvas ref={canvasRef} className="relative h-full w-full block" />
    </div>
  );
}
