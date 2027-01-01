'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Desktop hero canvas:
 * 1) Slow-drifting ambient specks
 * 2) Scroll- & pointer-reactive 3D wireframe torus-knot centerpiece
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
    let time = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    type Speck = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    type Vec3 = { x: number; y: number; z: number };

    let specks: Speck[] = [];

    // Build 3D torus-knot points (p=2, q=3)
    const KNOT_SEGMENTS = 140;
    const knotPoints: Vec3[] = Array.from({ length: KNOT_SEGMENTS }, (_, i) => {
      const t = (i / KNOT_SEGMENTS) * Math.PI * 2;
      const p = 2;
      const q = 3;
      const r = 1 + 0.36 * Math.cos(q * t);
      return {
        x: r * Math.cos(p * t),
        y: r * Math.sin(p * t),
        z: 0.48 * Math.sin(q * t),
      };
    });

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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

      // Ambient particles
      for (const s of specks) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(253, 248, 245, ${s.a})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D Torus-Knot Centerpiece
      const scrollFactor = Math.min(2.5, (window.scrollY || 0) / 500);
      const rotY = time * 0.35 + scrollFactor * 1.2 + smoothMouseX * 0.55;
      const rotX = 0.45 + Math.sin(time * 0.25) * 0.18 + scrollFactor * 0.6 + smoothMouseY * 0.4;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const radius = Math.min(width, height) * (0.28 + scrollFactor * 0.04);
      const cx = width * 0.72;
      const cy = height * 0.52;
      const fov = 4.2;

      const projected = knotPoints.map((pt) => {
        // Rotate Y
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.x * sinY + pt.z * cosY;
        // Rotate X
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const scale = fov / (fov + z2 + 2.2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      // Draw depth-shaded ribbon segments
      ctx.lineCap = 'round';
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        const b = projected[(i + 1) % projected.length];
        const depth = Math.max(0.15, Math.min(1, (1.2 - a.z) * 0.45));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(255, 84, 0, ${(depth * 0.55).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, a.scale * 3.2);
        ctx.stroke();

        // Subtle inner highlight every 4th vertex
        if (i % 4 === 0) {
          ctx.beginPath();
          ctx.arc(a.sx, a.sy, Math.max(1, a.scale * 2.1), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 62, 0, ${(depth * 0.65).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const tick = () => {
      time += 0.016;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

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

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    build();

    let cleanupObserver: (() => void) | null = null;

    if (reduced) {
      draw();
    } else {
      play();
      window.addEventListener('pointermove', onPointerMove, { passive: true });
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
        window.removeEventListener('pointermove', onPointerMove);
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
