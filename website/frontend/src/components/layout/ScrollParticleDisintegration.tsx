'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface BoxItem {
  type: 'box';
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string | null;
  bw: number;
  bc: string;
  rad: number;
}

interface ImgItem {
  type: 'img';
  el: HTMLImageElement;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface TextItem {
  type: 'text';
  t: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  font: string;
  ls: string;
}

type MeasuredItem = BoxItem | ImgItem | TextItem;

const SPEED = 1.35;
const NAV_SELECTOR = 'header, nav';
const AREAS_SELECTOR = 'main, section, footer';

function isClear(c: string): boolean {
  return !c || c === 'transparent' || /,\s*0(?:\.0+)?\)$/.test(c);
}

function hash(a: number, b: number): number {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Pixel-accurate scroll-driven particle disintegration effect based on the
 * user's reference algorithm. Renders DOM elements crossing the navbar bottom
 * edge to an offscreen canvas, masks the real DOM above the cut line, and
 * scatters 1–2px pixels deterministically into a Uint32Array output buffer.
 */
export function ScrollParticleDisintegration() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname?.startsWith('/services')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:40';
    document.body.appendChild(cv);

    const ctx = cv.getContext('2d');
    const src = document.createElement('canvas');
    const sx = src.getContext('2d', { willReadFrequently: true });
    if (!ctx || !sx) {
      cv.remove();
      return;
    }

    const nav = document.querySelector<HTMLElement>(NAV_SELECTOR);
    if (nav) {
      if (getComputedStyle(nav).position === 'static') {
        nav.style.position = 'relative';
      }
      nav.style.zIndex = '50';
    }

    let areas: HTMLElement[] = [];
    let items: MeasuredItem[] = [];
    let line = 100;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let queued = false;
    let rafId: number | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;

    const clearMasks = () => {
      for (const a of areas) {
        a.style.maskImage = '';
        a.style.webkitMaskImage = '';
      }
    };

    const draw = () => {
      queued = false;
      rafId = null;
      if (disposed || W <= 0 || H <= 0) return;

      for (const a of areas) {
        const cut = line - a.getBoundingClientRect().top;
        const mask = cut > 0 ? `linear-gradient(transparent ${cut}px, #000 ${cut}px)` : '';
        a.style.maskImage = mask;
        a.style.webkitMaskImage = mask;
      }

      ctx.clearRect(0, 0, W, H);

      const sy = window.scrollY;
      const band = Math.round(line * dpr);
      if (band <= 0) return;

      sx.setTransform(1, 0, 0, 1, 0, 0);
      sx.clearRect(0, 0, W, H);
      sx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const i of items) {
        const y = i.y - sy;
        if (y > line || y + i.h < 0) continue;

        if (i.type === 'box') {
          sx.beginPath();
          sx.roundRect(i.x, y, i.w, i.h, i.rad);
          if (i.fill) {
            sx.fillStyle = i.fill;
            sx.fill();
          }
          if (i.bw) {
            sx.strokeStyle = i.bc;
            sx.lineWidth = i.bw;
            sx.stroke();
          }
        } else if (i.type === 'img') {
          try {
            sx.drawImage(i.el, i.x, y, i.w, i.h);
          } catch {
            // Skip tainted or unloaded images
          }
        } else {
          sx.font = i.font;
          if ('letterSpacing' in sx) {
            (sx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = i.ls;
          }
          sx.fillStyle = i.color;
          const m = sx.measureText(i.t);
          const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent ?? 12;
          const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent ?? 3;
          sx.fillText(i.t, i.x, y + (i.h - asc - desc) / 2 + asc);
        }
      }

      const data = sx.getImageData(0, 0, W, band).data;
      const out = ctx.createImageData(W, H);
      const buf = new Uint32Array(out.data.buffer);
      const step = 2;

      for (let y = 0; y < band; y += step) {
        for (let x = 0; x < W; x += step) {
          const k = (y * W + x) * 4;
          const alpha = data[k + 3];
          if (alpha < 60) continue;

          const t = Math.min(1, (1 - y / band) * SPEED);
          if (t >= 1) continue;

          const docY = Math.round(y / dpr + sy);
          const a = hash(x, docY);
          const b = hash(docY, x);
          const nx = Math.round(x + (a - 0.5) * 110 * t * t * dpr);
          const ny = Math.round(y - b * 45 * t * dpr);
          const size = t < 0.1 ? step : 1;

          if (nx < 0 || ny < 0 || nx + size > W || ny + size > H) continue;

          const outAlpha = Math.round(alpha * (1 - t * t));
          const colour = ((outAlpha << 24) | (data[k + 2] << 16) | (data[k + 1] << 8) | data[k]) >>> 0;

          for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
              buf[(ny + r) * W + nx + c] = colour;
            }
          }
        }
      }

      ctx.putImageData(out, 0, 0);
    };

    const request = () => {
      if (!queued && !disposed) {
        queued = true;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const measure = () => {
      if (disposed) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      line = nav ? Math.max(60, nav.getBoundingClientRect().bottom) : 100;
      W = cv.width = src.width = Math.round(document.documentElement.clientWidth * dpr);
      H = Math.round((line + 40) * dpr);
      cv.height = src.height = H;
      cv.style.width = `${W / dpr}px`;
      cv.style.height = `${H / dpr}px`;

      const all = Array.from(document.querySelectorAll<HTMLElement>(AREAS_SELECTOR)).filter(
        (e) => !(nav && (e.contains(nav) || nav.contains(e)))
      );
      clearMasks();
      areas = all.filter((e) => !all.some((o) => o !== e && o.contains(e)));
      items = [];

      const sy = window.scrollY;
      for (const area of areas) {
        const nodes = [area, ...Array.from(area.querySelectorAll<HTMLElement>('*'))];
        for (const el of nodes) {
          const s = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          if (s.visibility === 'hidden' || !r.width || !r.height) continue;

          const bw = parseFloat(s.borderTopWidth) || 0;
          const isContainer =
            el === area ||
            el.tagName === 'MAIN' ||
            el.tagName === 'SECTION' ||
            el.tagName === 'FOOTER' ||
            r.width >= window.innerWidth * 0.92;
          if (!isContainer && (!isClear(s.backgroundColor) || bw)) {
            items.push({
              type: 'box',
              x: r.left,
              y: r.top + sy,
              w: r.width,
              h: r.height,
              fill: isClear(s.backgroundColor) ? null : s.backgroundColor,
              bw,
              bc: s.borderTopColor,
              rad: Math.min(parseFloat(s.borderTopLeftRadius) || 0, r.height / 2),
            });
          }

          if (el.tagName === 'IMG') {
            const img = el as HTMLImageElement;
            if (img.complete && img.naturalWidth) {
              try {
                if (new URL(img.currentSrc, window.location.href).origin === window.location.origin) {
                  items.push({ type: 'img', el: img, x: r.left, y: r.top + sy, w: r.width, h: r.height });
                }
              } catch {
                // Ignore invalid URL
              }
            }
          }

          for (const node of Array.from(el.childNodes)) {
            if (node.nodeType !== 3 || !node.textContent) continue;
            for (const m of node.textContent.matchAll(/\S+/g)) {
              const start = m.index ?? 0;
              const range = document.createRange();
              range.setStart(node, start);
              range.setEnd(node, start + m[0].length);
              const b = range.getBoundingClientRect();
              if (!b.width) continue;
              const t = s.textTransform === 'uppercase' ? m[0].toUpperCase() : m[0];
              items.push({
                type: 'text',
                t,
                x: b.left,
                y: b.top + sy,
                w: b.width,
                h: b.height,
                color: s.color,
                font: `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`,
                ls: s.letterSpacing === 'normal' ? '0px' : s.letterSpacing,
              });
            }
          }
        }
      }

      request();
    };

    const later = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(measure, 250);
    };

    const onScroll = () => {
      request();
      later();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', later);
    window.addEventListener('click', later);
    window.addEventListener('load', later);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    } else {
      later();
    }

    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', later);
      window.removeEventListener('click', later);
      window.removeEventListener('load', later);
      clearMasks();
      cv.remove();
    };
  }, [pathname]);

  return null;
}
