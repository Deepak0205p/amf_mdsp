'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function LoadingScreen() {
  const [active, setActive] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const pathOrangeRef = useRef<SVGPathElement>(null);
  const pathPinkRef = useRef<SVGPathElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);
  const letterBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 0. Accessibility check
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.body.setAttribute('data-two26-loader-done', 'true');
      window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive(false);
      return;
    }

    // Check internal session navigation
    const navEntries = typeof performance !== 'undefined' ? performance.getEntriesByType('navigation') : [];
    const isReload = navEntries.length > 0 && (navEntries[0] as PerformanceNavigationTiming).type === 'reload';
    const wasNavigated = typeof window !== 'undefined' && sessionStorage.getItem('amberflow_navigated') === 'true';

    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (
        href &&
        !href.startsWith('#') &&
        !href.startsWith('mailto:') &&
        !href.startsWith('tel:') &&
        target.getAttribute('target') !== '_blank'
      ) {
        sessionStorage.setItem('amberflow_navigated', 'true');
      }
    };
    document.addEventListener('click', handleLinkClick);

    if (wasNavigated && !isReload) {
      sessionStorage.removeItem('amberflow_navigated');
      // The loader is skipped on internal navigation — still announce that the
      // intro is over so any gated entrance animation (e.g. the about hero)
      // starts immediately instead of waiting for a timeout.
      document.body.setAttribute('data-two26-loader-done', 'true');
      window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
      setActive(false);
      return () => document.removeEventListener('click', handleLinkClick);
    }

    // 1. Initial stroke setups
    const pathOrange = pathOrangeRef.current;
    const pathPink = pathPinkRef.current;
    const ribbon = ribbonRef.current;
    const letterBox = letterBoxRef.current;
    const loader = loaderRef.current;

    const BG_STROKE_WIDTH_START = 3200;
    const BG_STROKE_WIDTH_END = 1000;

    if (pathOrange) {
      const len0 = pathOrange.getTotalLength ? pathOrange.getTotalLength() : 3000;
      pathOrange.style.strokeDasharray = `${len0}`;
      pathOrange.style.strokeDashoffset = '0';
      gsap.set(pathOrange, { x: 0, y: 0, strokeWidth: BG_STROKE_WIDTH_START });
    }

    if (pathPink) {
      const len1 = pathPink.getTotalLength ? pathPink.getTotalLength() : 3000;
      pathPink.style.strokeDasharray = `${len1}`;
      pathPink.style.strokeDashoffset = '0';
      gsap.set(pathPink, { x: 0, y: 0, strokeWidth: BG_STROKE_WIDTH_START });
    }

    // Initial ribbon state (invisible start)
    if (ribbon) {
      const lenR = ribbon.getTotalLength ? ribbon.getTotalLength() : 2500;
      ribbon.style.strokeDasharray = `${lenR * 0.08} ${lenR}`;
      ribbon.style.strokeDashoffset = `${lenR}`;
      gsap.set(ribbon, { strokeWidth: 0 });
    }

    // Select words and characters
    const wordAmberChars = letterBox ? Array.from(letterBox.querySelectorAll<HTMLElement>('.word-amber .amber-char')) : [];
    const wordFlowChars = letterBox ? Array.from(letterBox.querySelectorAll<HTMLElement>('.word-flow .amber-char')) : [];

    // Clean zero-state for characters with hardware acceleration
    [...wordAmberChars, ...wordFlowChars].forEach((char) => {
      gsap.set(char, {
        scale: 0.6,
        opacity: 0,
        y: 15,
        force3D: true,
        transformOrigin: '50% 50%',
      });
    });

    // Make elements visible now that initial transforms are zeroed (prevents FOUC)
    if (ribbon) ribbon.style.visibility = 'visible';
    if (letterBox) letterBox.style.visibility = 'visible';

    // 2. Logo entrance timeline (Buttery smooth fluid motion)
    const logoTl = gsap.timeline({ delay: 0.2 });

    if (ribbon) {
      const lenR = ribbon.getTotalLength ? ribbon.getTotalLength() : 2500;
      logoTl
        .to(ribbon, { strokeWidth: 18, duration: 0.7, ease: 'power2.out', force3D: true }, 0)
        .to(ribbon, { strokeDashoffset: lenR * 0.42, duration: 1.4, ease: 'power2.inOut', force3D: true }, 0);
    }

    // Step 2A: First Word "AMBER" letters glide & pop in smoothly
    if (wordAmberChars.length > 0) {
      logoTl.to(
        wordAmberChars,
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power3.out',
          force3D: true,
        },
        '-=0.85'
      );
    }

    // Step 2B: Second Word "FLOW" follows seamlessly
    if (wordFlowChars.length > 0) {
      logoTl.to(
        wordFlowChars,
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power3.out',
          force3D: true,
        },
        '-=0.2'
      );
    }

    // Ribbon completes stroke sweep away smoothly
    if (ribbon) {
      const lenR = ribbon.getTotalLength ? ribbon.getTotalLength() : 2500;
      logoTl
        .to(ribbon, { strokeDashoffset: -lenR * 0.08, duration: 0.8, ease: 'power2.inOut', force3D: true }, '-=0.25')
        .to(ribbon, { strokeWidth: 0, duration: 0.35, ease: 'power2.in', force3D: true }, '-=0.35');
    }

    // 3. Exit Sequence (Pink Wipe -> Orange Wipe -> Page Reveal)
    const runExitSequence = () => {
      const exitTl = gsap.timeline({
        onComplete: () => {
          if (loader) {
            loader.style.display = 'none';
            loader.style.pointerEvents = 'none';
          }
          document.body.style.overflow = '';
          document.body.setAttribute('data-two26-loader-done', 'true');
          window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
          setActive(false);
        },
      });

      // Brief hold so user appreciates the complete logo
      exitTl.to({}, { duration: 0.25 });

      const SWEEP_DURATION = 0.65;

      // Phase 1: Light Pink Stroke (#F9E2E1) sweeps down & right
      if (pathPink) {
        const len1 = pathPink.getTotalLength ? pathPink.getTotalLength() : 3000;
        exitTl.to(
          pathPink,
          {
            strokeDashoffset: -len1 * 0.5,
            strokeWidth: BG_STROKE_WIDTH_END,
            y: 1800,
            x: 900,
            duration: SWEEP_DURATION,
            ease: 'power2.inOut',
            force3D: true,
          },
          'pinkStart'
        );
      }

      // Center logo fades into the sweep
      if (letterBox) {
        exitTl.to(
          letterBox,
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            ease: 'power2.out',
            force3D: true,
          },
          'pinkStart+=' + SWEEP_DURATION * 0.15
        );
      }

      // Phase 2: Electric Orange Stroke (#FF5400) sweeps down & left
      if (pathOrange) {
        const len0 = pathOrange.getTotalLength ? pathOrange.getTotalLength() : 3000;
        exitTl.to(
          pathOrange,
          {
            strokeDashoffset: -len0 * 0.5,
            strokeWidth: BG_STROKE_WIDTH_END,
            y: 1800,
            x: -900,
            duration: SWEEP_DURATION,
            ease: 'power2.inOut',
            force3D: true,
          },
          'pinkStart+=' + SWEEP_DURATION * 0.25
        );
      }
    };

    let exitTriggered = false;
    let isWindowLoaded = document.readyState === 'complete';
    let isLogoDone = false;

    const checkExit = () => {
      if (isLogoDone && isWindowLoaded && !exitTriggered) {
        exitTriggered = true;
        runExitSequence();
      }
    };

    if (!isWindowLoaded) {
      window.addEventListener('load', () => {
        isWindowLoaded = true;
        checkExit();
      });
    }

    logoTl.eventCallback('onComplete', () => {
      isLogoDone = true;
      checkExit();
    });

    const fallbackTimeout = setTimeout(() => {
      if (!exitTriggered) {
        isWindowLoaded = true;
        isLogoDone = true;
        checkExit();
      }
    }, 4500);

    return () => {
      clearTimeout(fallbackTimeout);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={loaderRef}
      className="loader fixed inset-0 z-[99999] w-full h-[100dvh] flex items-center justify-center overflow-hidden pointer-events-auto bg-[#F9E2E1] select-none"
      style={{ touchAction: 'none' }}
    >
      {/* Background SVG Stroke Curtain Layers */}
      <div className="svg-bg-stroke absolute inset-0 w-full h-full pointer-events-none z-[1]">
        <svg
          className="w-full h-full object-cover block"
          viewBox="0 0 1500 1093"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Orange path (bottom layer) */}
          <path
            ref={pathOrangeRef}
            d="M1500 0C687.437 32.0206 767.477 1069.1 4.43459e-05 1093"
            stroke="#FF5400"
            strokeWidth="3200"
            strokeLinecap="round"
          />
          {/* Pink path (top layer, covers screen initially) */}
          <path
            ref={pathPinkRef}
            d="M0 0C812.563 32.0206 732.523 1069.1 1500 1093"
            stroke="#F9E2E1"
            strokeWidth="3200"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Centered Kinetic Brand Reveal */}
      <div className="loader-inner relative z-[2] flex flex-col items-center justify-center w-full max-w-[1200px] px-6 pointer-events-none">
        <div className="relative w-full max-w-[900px] flex flex-col items-center justify-center min-h-[220px]">
          {/* Kinetic Ribbon SVG */}
          <svg
            className="w-full h-auto max-h-[380px] overflow-visible"
            viewBox="0 0 1451 1004"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Serpentine sweeping ribbon */}
            <path
              ref={ribbonRef}
              d="M9.5022 602.203C130.513 541.926 163.851 545.542 284.259 610.875C402.641 675.109 590.609 623.802 578.502 465.31C573.002 393.31 660.002 382.81 660.002 453.81C660.002 483.31 659.762 495.353 660.002 523.727C660.231 550.772 660.002 579.905 680.502 583.81C694.002 586.381 704.502 579.31 714.002 568.81C723.502 558.31 729.048 555.163 742.502 518.31C754.002 486.81 741.002 472.31 725.502 472.31C707.002 472.31 697.492 491.81 709.002 520.31C719.502 546.31 727.301 559.545 738.502 571.31C741.834 574.81 763.118 593.044 779.002 579.31C793.002 567.205 791.002 543.59 791.002 516.31C791.002 500.999 791.002 485.31 791.002 453.81C791.002 249.749 1224 388.703 1246.5 576.703C1256.82 662.894 1163 668.866 1163 619.703C1163 541.203 1350.5 512.703 1441 527.703"
              stroke="#FF5400"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ visibility: 'hidden' }}
            />
          </svg>

          {/* Staggered Pop-in Brand Characters */}
          <div
            ref={letterBoxRef}
            className="absolute inset-0 flex items-center justify-center gap-4 sm:gap-6 md:gap-8 pointer-events-none"
            style={{ visibility: 'hidden', willChange: 'transform, opacity' }}
          >
            {/* Word 1: AMBER */}
            <div className="word-amber flex items-center gap-1 sm:gap-2 md:gap-3">
              {'AMBER'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="amber-char text-[#FF5400] font-black uppercase text-4xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none"
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    letterSpacing: '-0.04em',
                    display: 'inline-block',
                    willChange: 'transform, opacity',
                  }}
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Word 2: FLOW */}
            <div className="word-flow flex items-center gap-1 sm:gap-2 md:gap-3">
              {'FLOW'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="amber-char text-[#FF5400] font-black uppercase text-4xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none"
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    letterSpacing: '-0.04em',
                    display: 'inline-block',
                    willChange: 'transform, opacity',
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Boutique Studio Tag */}
        <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] font-medium text-[#FF5400]/80">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5400] animate-ping" />
          <span>Independent Digital Studio</span>
        </div>
      </div>
    </div>
  );
}
