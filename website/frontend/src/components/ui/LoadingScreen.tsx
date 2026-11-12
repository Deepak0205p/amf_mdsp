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
  const tagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const announceLoaderDone = () => {
      document.body.setAttribute('data-two26-loader-done', 'true');
      (window as unknown as { __two26LoaderDone?: boolean }).__two26LoaderDone = true;
      window.dispatchEvent(new CustomEvent('two26:loaderComplete'));
    };

    // 0. Accessibility check
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      announceLoaderDone();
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
      announceLoaderDone();
      setActive(false);
      return () => document.removeEventListener('click', handleLinkClick);
    }

    // Configure GSAP ticker for smooth frame interpolation
    gsap.ticker.lagSmoothing(500, 33);

    // 1. Initial stroke & element setups
    const pathOrange = pathOrangeRef.current;
    const pathPink = pathPinkRef.current;
    const ribbon = ribbonRef.current;
    const letterBox = letterBoxRef.current;
    const tag = tagRef.current;
    const loader = loaderRef.current;

    const BG_STROKE_WIDTH = 3200;

    if (pathOrange) {
      const len0 = pathOrange.getTotalLength ? pathOrange.getTotalLength() : 3000;
      pathOrange.style.strokeDasharray = `${len0}`;
      pathOrange.style.strokeDashoffset = '0';
      gsap.set(pathOrange, { x: 0, y: 0, strokeWidth: BG_STROKE_WIDTH, force3D: true });
    }

    if (pathPink) {
      const len1 = pathPink.getTotalLength ? pathPink.getTotalLength() : 3000;
      pathPink.style.strokeDasharray = `${len1}`;
      pathPink.style.strokeDashoffset = '0';
      gsap.set(pathPink, { x: 0, y: 0, strokeWidth: BG_STROKE_WIDTH, force3D: true });
    }

    // Initial serpentine ribbon state (graceful 36% flowing segment)
    const lenR = ribbon && ribbon.getTotalLength ? ribbon.getTotalLength() : 2500;
    const segmentLen = lenR * 0.36;
    if (ribbon) {
      ribbon.style.strokeDasharray = `${segmentLen} ${lenR * 1.5}`;
      ribbon.style.strokeDashoffset = `${segmentLen}`;
      gsap.set(ribbon, { strokeWidth: 0, opacity: 0.95, force3D: true });
    }

    // Select words and characters
    const wordAmberChars = letterBox
      ? Array.from(letterBox.querySelectorAll<HTMLElement>('.word-amber .amber-char'))
      : [];
    const wordFlowChars = letterBox
      ? Array.from(letterBox.querySelectorAll<HTMLElement>('.word-flow .amber-char'))
      : [];

    // Smooth 3D editorial zero-state for characters
    [...wordAmberChars, ...wordFlowChars].forEach((char) => {
      gsap.set(char, {
        yPercent: 75,
        scale: 0.88,
        rotationX: -24,
        opacity: 0,
        force3D: true,
        transformPerspective: 800,
        transformOrigin: '50% 80%',
      });
    });

    if (tag) {
      gsap.set(tag, { y: 14, opacity: 0, force3D: true });
    }

    // Reveal containers now that initial transforms are applied (prevents FOUC)
    if (ribbon) ribbon.style.visibility = 'visible';
    if (letterBox) letterBox.style.visibility = 'visible';
    if (tag) tag.style.visibility = 'visible';

    // 2. Main Logo & Ribbon Entrance Timeline (Deliberate, silky editorial pacing)
    const logoTl = gsap.timeline({ delay: 0.25 });

    if (ribbon) {
      // Ribbon swells in smoothly and glides continuously across the curve
      logoTl
        .to(
          ribbon,
          {
            strokeWidth: 18,
            duration: 1.05,
            ease: 'sine.out',
            force3D: true,
          },
          0
        )
        .to(
          ribbon,
          {
            strokeDashoffset: -lenR * 1.02,
            duration: 2.75,
            ease: 'power2.inOut',
            force3D: true,
          },
          0
        )
        .to(
          ribbon,
          {
            strokeWidth: 0,
            opacity: 0,
            duration: 0.75,
            ease: 'sine.inOut',
            force3D: true,
          },
          2.0
        );
    }

    // Step 2A: First word "AMBER" glides up with silky exponential deceleration
    if (wordAmberChars.length > 0) {
      logoTl.to(
        wordAmberChars,
        {
          yPercent: 0,
          scale: 1,
          rotationX: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.075,
          ease: 'expo.out',
          force3D: true,
        },
        0.38
      );
    }

    // Step 2B: Second word "FLOW" follows in a seamless wave
    if (wordFlowChars.length > 0) {
      logoTl.to(
        wordFlowChars,
        {
          yPercent: 0,
          scale: 1,
          rotationX: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.08,
          ease: 'expo.out',
          force3D: true,
        },
        0.78
      );
    }

    // Step 2C: Studio subtitle tag rises softly underneath
    if (tag) {
      logoTl.to(
        tag,
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          force3D: true,
        },
        1.15
      );
    }

    // 3. Exit Sequence (Appreciation hold -> Silky Blush Curtain -> Electric Orange Curtain -> Reveal)
    const runExitSequence = () => {
      let announced = false;
      const triggerEarlyReveal = () => {
        if (!announced) {
          announced = true;
          announceLoaderDone();
        }
      };

      const exitTl = gsap.timeline({
        onComplete: () => {
          triggerEarlyReveal();
          if (loader) {
            loader.style.display = 'none';
            loader.style.pointerEvents = 'none';
          }
          document.body.style.overflow = '';
          setActive(false);
        },
      });

      // Calm editorial hold so the eye registers the full "AMBER FLOW" lockup
      exitTl.to({}, { duration: 0.6 });

      const SWEEP_DURATION = 1.35;

      // Center logo & tag float up and dissolve smoothly into the curtain motion
      if (letterBox) {
        exitTl.to(
          letterBox,
          {
            y: -26,
            scale: 0.96,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.inOut',
            force3D: true,
          },
          'curtainStart+=0.08'
        );
      }

      if (tag) {
        exitTl.to(
          tag,
          {
            y: -16,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.inOut',
            force3D: true,
          },
          'curtainStart'
        );
      }

      // Phase 1: Blush Cream Curtain (#F9E2E1) glides down & right revealing Electric Orange
      if (pathPink) {
        const len1 = pathPink.getTotalLength ? pathPink.getTotalLength() : 3000;
        exitTl.to(
          pathPink,
          {
            strokeDashoffset: -len1 * 0.45,
            y: 1750,
            x: 880,
            duration: SWEEP_DURATION,
            ease: 'expo.inOut',
            force3D: true,
          },
          'curtainStart'
        );
      }

      // Phase 2: Electric Orange Curtain (#FF5400) follows with a layered offset
      if (pathOrange) {
        const len0 = pathOrange.getTotalLength ? pathOrange.getTotalLength() : 3000;
        exitTl.to(
          pathOrange,
          {
            strokeDashoffset: -len0 * 0.45,
            y: 1750,
            x: -880,
            duration: SWEEP_DURATION * 1.05,
            ease: 'expo.inOut',
            force3D: true,
            onStart: () => {
              // Allow pointer interaction with the page as soon as the final curtain is sweeping away
              if (loader) {
                loader.style.pointerEvents = 'none';
              }
            },
          },
          'curtainStart+=0.26'
        );
      }

      // Announce loader completion partway through the orange sweep so hero entrances choreograph seamlessly
      exitTl.call(triggerEarlyReveal, [], 'curtainStart+=0.95');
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

    const handleWindowLoad = () => {
      isWindowLoaded = true;
      checkExit();
    };

    if (!isWindowLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true });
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
    }, 7000);

    return () => {
      clearTimeout(fallbackTimeout);
      window.removeEventListener('load', handleWindowLoad);
      document.removeEventListener('click', handleLinkClick);
      logoTl.kill();
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={loaderRef}
      className="loader fixed inset-0 z-[99999] w-full h-[100dvh] flex items-center justify-center overflow-hidden pointer-events-auto bg-[#F8EEE8]/0 select-none"
      style={{ touchAction: 'none', willChange: 'opacity, transform' }}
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
          {/* Blush Pink path (top layer, covers screen initially) */}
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
        <div className="relative w-full max-w-[920px] flex flex-col items-center justify-center min-h-[240px]">
          {/* Kinetic Serpentine Ribbon SVG */}
          <svg
            className="w-full h-auto max-h-[380px] overflow-visible"
            viewBox="0 0 1451 1004"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={ribbonRef}
              d="M9.5022 602.203C130.513 541.926 163.851 545.542 284.259 610.875C402.641 675.109 590.609 623.802 578.502 465.31C573.002 393.31 660.002 382.81 660.002 453.81C660.002 483.31 659.762 495.353 660.002 523.727C660.231 550.772 660.002 579.905 680.502 583.81C694.002 586.381 704.502 579.31 714.002 568.81C723.502 558.31 729.048 555.163 742.502 518.31C754.002 486.81 741.002 472.31 725.502 472.31C707.002 472.31 697.492 491.81 709.002 520.31C719.502 546.31 727.301 559.545 738.502 571.31C741.834 574.81 763.118 593.044 779.002 579.31C793.002 567.205 791.002 543.59 791.002 516.31C791.002 500.999 791.002 485.31 791.002 453.81C791.002 249.749 1224 388.703 1246.5 576.703C1256.82 662.894 1163 668.866 1163 619.703C1163 541.203 1350.5 512.703 1441 527.703"
              stroke="#FF5400"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ visibility: 'hidden', willChange: 'stroke-dashoffset, stroke-width' }}
            />
          </svg>

          {/* Staggered Editorial Brand Characters */}
          <div
            ref={letterBoxRef}
            className="absolute inset-0 flex items-center justify-center gap-4 sm:gap-7 md:gap-10 pointer-events-none"
            style={{ visibility: 'hidden', willChange: 'transform, opacity' }}
          >
            {/* Word 1: AMBER */}
            <div className="word-amber flex items-center gap-0.5 sm:gap-1.5 md:gap-2">
              {'AMBER'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="amber-char font-nichrome text-[#FF5400] font-bold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-normal leading-none"
                  style={{
                    display: 'inline-block',
                    willChange: 'transform, opacity',
                  }}
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Word 2: FLOW */}
            <div className="word-flow flex items-center gap-0.5 sm:gap-1.5 md:gap-2">
              {'FLOW'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="amber-char font-nichrome text-[#FF5400] font-bold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-normal leading-none"
                  style={{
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
        <div
          ref={tagRef}
          style={{ visibility: 'hidden', willChange: 'transform, opacity' }}
          className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.28em] font-medium text-[#FF5400]/85"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5400] animate-pulse" />
          <span>Independent Digital Studio</span>
        </div>
      </div>
    </div>
  );
}
