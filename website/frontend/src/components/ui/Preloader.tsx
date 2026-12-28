'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const INTRO_KEY = 'af_intro_done';
const COLUMN_COUNT = 5;
const EASE_EXIT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_SWEEP: [number, number, number, number] = [0.22, 1, 0.36, 1];

function announceLoaderDone() {
  if (typeof window === 'undefined') return;
  try {
    document.body.setAttribute('data-two26-loader-done', 'true');
    (window as unknown as { __two26LoaderDone?: boolean }).__two26LoaderDone = true;
    window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
  } catch {
    // Ignore DOM event errors in restricted environments
  }
}

function readIntroDone(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return true;
  }
}

function markIntroDone(): void {
  try {
    window.sessionStorage.setItem(INTRO_KEY, '1');
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function isErrorPage(): boolean {
  if (typeof document === 'undefined') return false;
  if (document.title.includes('404') || document.body.dataset.notFound === 'true') return true;
  return Boolean(document.querySelector('[data-next-error], [data-not-found]'));
}

/**
 * TIER 1 — First-Visit Cinematic Intro (max ~1.1s).
 *
 * - Runs ONLY once per session on `/` when `prefers-reduced-motion` is not active
 *   and the user is not on a 404/error page.
 * - Uses GPU-only properties (transform, opacity).
 * - Never blocks SSR readability or traps hero H1 opacity at 0.
 * - Unmounts cleanly after the staggered 5-column curtain exits.
 */
export function Preloader() {
  const pathname = usePathname();
  // Start unmounted on SSR to guarantee zero hydration mismatch and instant SSR text paint
  const [phase, setPhase] = useState<'idle' | 'playing' | 'exiting' | 'done'>('idle');
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const shouldSkip =
      prefersReduced ||
      pathname !== '/' ||
      isErrorPage() ||
      readIntroDone();

    if (shouldSkip) {
      announceLoaderDone();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase('done');
      return;
    }

    setPhase('playing');

    const startTime = performance.now();
    const countDuration = 600; // ms (00 -> 100)

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / countDuration);
      // Smooth cubic ease-out for crisp counter acceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setCount(100);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    // Begin staggered 5-column curtain exit right after sweep finishes
    const exitTimer = window.setTimeout(() => {
      markIntroDone();
      announceLoaderDone();
      setPhase('exiting');
    }, 640);

    // Unmount cleanly after columns finish translating (-100%, 0.4s + 4*0.035s = 0.54s)
    // Total runtime ≈ 1.1s
    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1180);

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [pathname]);

  if (phase === 'idle' || phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* 5 seamless vertical curtain columns */}
      <div className="absolute inset-0 grid grid-cols-5">
        {Array.from({ length: COLUMN_COUNT }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '0%' }}
            animate={{ y: isExiting ? '-100%' : '0%' }}
            transition={{
              duration: 0.45,
              delay: isExiting ? i * 0.035 : 0,
              ease: EASE_EXIT,
            }}
            className="h-full w-full bg-[#F8EEE8] will-change-transform"
          />
        ))}
      </div>

      {/* Centered wordmark, hairline progress bar, and tabular counter */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -16 : 0 }}
        transition={{ duration: 0.28, ease: EASE_SWEEP }}
        className="relative z-10 flex w-full max-w-sm flex-col items-center px-6"
      >
        <div className="overflow-hidden">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.38, ease: EASE_SWEEP }}
            className="block font-nichrome text-5xl uppercase tracking-normal text-[#171717] will-change-transform sm:text-6xl"
          >
            AMBER FLOW
          </motion.span>
        </div>

        {/* Razor-thin 2px hairline progress line sweeping via scaleX */}
        <div className="mt-5 h-[2px] w-full overflow-hidden bg-[#171717]/[0.12]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, ease: EASE_SWEEP }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#FF5400] will-change-transform"
          />
        </div>

        {/* Crisp tabular-nums counter */}
        <div className="mt-2.5 flex w-full items-center justify-end">
          <span className="font-mono text-xs font-semibold tabular-nums tracking-[0.14em] text-[#C83E00]">
            {String(count).padStart(2, '0')}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
