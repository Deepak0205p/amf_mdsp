'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Mobile hero particle field.
 * Lightweight 2D canvas with DPR capped at 1 and fewer specks for smooth
 * battery-friendly mobile performance.
 */
export default function ThreeHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let raf = 0;

    type Speck = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    let specks: Speck[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);

      // Keep mobile particle count very light (24–48 specks).
      const count = Math.min(48, Math.max(24, Math.round((width * height) / 14000)));
      specks = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.6,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        a: Math.random() * 0.4 + 0.18,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of specks) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(253, 248, 245, ${s.a})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      for (const s of specks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -3) s.x = width + 3;
        if (s.x > width + 3) s.x = -3;
        if (s.y < -3) s.y = height + 3;
        if (s.y > height + 3) s.y = -3;
      }
      draw();
      raf = window.requestAnimationFrame(tick);
    };

    build();

    let cleanupObserver: (() => void) | null = null;
    const play = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };
    const pause = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    if (reduced) {
      draw();
    } else {
      play();
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) play();
          else pause();
        },
        { threshold: 0 }
      );
      observer.observe(canvas);

      const onVisibility = () => {
        if (document.hidden) pause();
        else play();
      };
      document.addEventListener('visibilitychange', onVisibility);

      cleanupObserver = () => {
        observer.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }

    const onResize = () => {
      build();
      if (reduced) draw();
    };
    window.addEventListener('resize', onResize);

    return () => {
      pause();
      window.removeEventListener('resize', onResize);
      cleanupObserver?.();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
