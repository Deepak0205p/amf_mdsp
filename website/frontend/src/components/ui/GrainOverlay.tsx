'use client';

import React from 'react';

/**
 * Film-grain overlay.
 *
 * Previously a full-viewport <svg> with an feTurbulence filter — the browser
 * has to rasterise noise for the whole screen, which is expensive while
 * scrolling. The same grain is now a 120x120 noise tile repeated as a CSS
 * background: the browser rasterises it once and tiles it.
 */
const NOISE_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

export function GrainOverlay() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.035]"
      aria-hidden="true"
      style={{
        backgroundImage: NOISE_TILE,
        backgroundRepeat: 'repeat',
        backgroundSize: '120px 120px',
        willChange: 'transform',
      }}
    />
  );
}
