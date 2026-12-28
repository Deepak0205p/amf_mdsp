'use client';

import React, { useEffect, useState } from 'react';

/**
 * Lightweight mobile loading screen — quickly fades out without heavy SVG stroke animations.
 */
export function MobileLoadingScreen() {
  const [active, setActive] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const announceLoaderDone = () => {
      document.body.setAttribute('data-two26-loader-done', 'true');
      (window as unknown as { __two26LoaderDone?: boolean }).__two26LoaderDone = true;
      window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      announceLoaderDone();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive(false);
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), 250);
    const doneTimer = setTimeout(() => {
      announceLoaderDone();
      setActive(false);
    }, 550);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8EEE8] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <span className="font-nichrome text-4xl uppercase tracking-normal text-[#FF5400]">
        Amber Flow
      </span>
    </div>
  );
}
