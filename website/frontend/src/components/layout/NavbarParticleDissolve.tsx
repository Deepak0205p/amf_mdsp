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

    const spawnBurst = (scrollDelta: number) => {
      const intensity = Math.min(18, Math.max(4, Math.round(Math.abs(scrollDelta) * 0.45)));
      const bandY = window.innerWidth < 768 ? 58 : 74;

      for (let i = 0; i < intensity; i++) {
        if (particles.length > 180) particles.shift();
        const x = Math.random() * width;
        const y = bandY + (Math.random() - 0.5) * 20;
        const speedUp = 0.6 + Math.random() * 1.9 + Math.min(2.2, Math.abs(scrollDelta) * 0.03);
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.8,
          vy: -speedUp,
          size: 1.5 + Math.random() * 3.2,
          life: 0,
          maxLife: 24 + Math.random() * 28,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, HEIGHT);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife || p.y < -10) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.965;

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.85;
        const radius = p.size * (1 - progress * 0.6);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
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
      if (currentY > 12 && Math.abs(delta) > 0.5) {
        spawnBurst(delta);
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
      {/* Soft top dissolve mask so content fades cleanly as particles break away */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(248, 238, 232, 0.94) 0%, rgba(248, 238, 232, 0.68) 46%, rgba(248, 238, 232, 0) 100%)',
        }}
      />
      <canvas ref={canvasRef} className="relative h-full w-full block" />
    </div>
  );
}
