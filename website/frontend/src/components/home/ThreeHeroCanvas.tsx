'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Hero particle field.
 *
 * Previously a three.js / @react-three/fiber `<points>` cloud. That stack is not
 * React 19 compatible and shipped ~200 kB of extra JavaScript, so the same
 * visual (slow-drifting specks over the orange band) is rendered with a plain
 * 2D canvas instead — no WebGL, no reconciler, no extra dependencies.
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
    let dpr = 1;
    let raf = 0;

    type Speck = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    let specks: Speck[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with the band, so small screens stay light.
      const count = Math.min(180, Math.max(60, Math.round((width * height) / 8000)));
      specks = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.5,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        a: Math.random() * 0.45 + 0.15,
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

        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
        if (s.y > height + 4) s.y = -4;
      }
      draw();
      raf = window.requestAnimationFrame(tick);
    };

    const play = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(tick);
    };

    const pause = () => {
      if (!raf) return;
      window.cancelAnimationFrame(raf);
      raf = 0;
    };

    build();

    let cleanupObserver: (() => void) | null = null;

    if (reduced) {
      draw();
    } else {
      play();
      // Stop burning frames when the band is off-screen or the tab is hidden.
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
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
