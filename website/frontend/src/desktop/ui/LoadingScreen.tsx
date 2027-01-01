'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function DesktopLoadingScreen() {
  const [active, setActive] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const maskGroupRef = useRef<SVGGElement>(null);
  const outlineGroupRef = useRef<SVGGElement>(null);
  const cutoutSvgRef = useRef<SVGSVGElement>(null);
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

    // 1. Initial element setups
    const letterBox = letterBoxRef.current;
    const tag = tagRef.current;
    const loader = loaderRef.current;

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
    if (letterBox) letterBox.style.visibility = 'visible';
    if (tag) tag.style.visibility = 'visible';

    // 2. Main Logo Entrance Timeline (Deliberate, silky editorial pacing)
    const logoTl = gsap.timeline({ delay: 0.15 });

    // Step 2A: First word "AMBER" glides up with silky exponential deceleration
    if (wordAmberChars.length > 0) {
      logoTl.to(
        wordAmberChars,
        {
          yPercent: 0,
          scale: 1,
          rotationX: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.07,
          ease: 'expo.out',
          force3D: true,
        },
        0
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
          duration: 1.05,
          stagger: 0.075,
          ease: 'expo.out',
          force3D: true,
        },
        0.35
      );
    }

    // Step 2C: Studio subtitle tag rises softly underneath
    if (tag) {
      logoTl.to(
        tag,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          force3D: true,
        },
        0.7
      );
    }

    // 3. Exit Sequence (Hold -> Slow opaque-to-translucent growth -> ~80% zoom reveal + slow unblur)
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

      // Minimal beat before zooming into the "R"
      exitTl.to({}, { duration: 0.05 });

      const allChars = letterBox
        ? Array.from(letterBox.querySelectorAll<HTMLElement>('.amber-char'))
        : [];
      const cutoutSvg = cutoutSvgRef.current;
      const maskGroup = maskGroupRef.current;
      const outlineGroup = outlineGroupRef.current;
      const backdrop = backdropRef.current;

      // Index 4 in "AMBER" + "FLOW" is the 'R'
      const rChar = allChars[4];

      if (cutoutSvg && maskGroup && outlineGroup && letterBox && allChars.length > 0 && rChar) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        cutoutSvg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

        const SVG_NS = 'http://www.w3.org/2000/svg';
        maskGroup.innerHTML = '';
        outlineGroup.innerHTML = '';

        allChars.forEach((charEl) => {
          const rect = charEl.getBoundingClientRect();
          const cs = window.getComputedStyle(charEl);
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          const createCharNode = (isMask: boolean) => {
            const t = document.createElementNS(SVG_NS, 'text');
            t.textContent = charEl.textContent || '';
            t.setAttribute('x', String(cx));
            t.setAttribute('y', String(cy));
            t.setAttribute('text-anchor', 'middle');
            t.setAttribute('dominant-baseline', 'central');
            t.setAttribute('font-family', cs.fontFamily);
            t.setAttribute('font-size', cs.fontSize);
            t.setAttribute('font-weight', cs.fontWeight);
            t.style.fontSynthesis = cs.fontSynthesis;
            t.style.fontFeatureSettings = cs.fontFeatureSettings;
            if (isMask) {
              t.setAttribute('fill', '#000000');
            } else {
              t.setAttribute('fill', 'none');
              t.setAttribute('stroke', '#FF5400');
              t.setAttribute('stroke-width', '1');
              t.setAttribute('vector-effect', 'non-scaling-stroke');
              t.setAttribute('stroke-linejoin', 'round');
            }
            return t;
          };

          maskGroup.appendChild(createCharNode(true));
          outlineGroup.appendChild(createCharNode(false));
        });

        const rRect = rChar.getBoundingClientRect();
        const originX = rRect.left + rRect.width * 0.42;
        const originY = rRect.top + rRect.height * 0.45;
        const lbRect = letterBox.getBoundingClientRect();
        const lbOriginX = originX - lbRect.left;
        const lbOriginY = originY - lbRect.top;

        gsap.set([maskGroup, outlineGroup], {
          svgOrigin: `${originX} ${originY}`,
          scale: 1,
        });
        gsap.set(letterBox, {
          transformOrigin: `${lbOriginX}px ${lbOriginY}px`,
          scale: 1,
        });
        gsap.set(maskGroup, { opacity: 0 });
        gsap.set(outlineGroup, { opacity: 0 });
        gsap.set(cutoutSvg, { opacity: 1, visibility: 'visible' });
        if (loader) {
          gsap.set(loader, {
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
          });
        }

        // Hide solid backdrop seamlessly now that cutoutSvg's #F0E3DA rect is behind letterBox
        if (backdrop) {
          exitTl.set(backdrop, { backgroundColor: 'transparent' }, 'zoomStart');
        }
        if (tag) {
          exitTl.to(
            tag,
            {
              y: -12,
              opacity: 0,
              duration: 0.45,
              ease: 'power2.out',
              force3D: true,
            },
            'zoomStart'
          );
        }

        // 1. Continuous zoom through the "R" (HTML letterBox + SVG mask & outline in lockstep)
        exitTl.to(
          [letterBox, maskGroup, outlineGroup],
          {
            scale: 85,
            duration: 1.85,
            ease: 'power3.in',
            force3D: true,
            onStart: () => {
              if (loader) {
                loader.style.pointerEvents = 'none';
              }
            },
          },
          'zoomStart'
        );

        // 2. Subtle opaque -> translucent shift while the logo grows (0% -> ~80% of zoom)
        exitTl.to(
          letterBox,
          {
            opacity: 0.22,
            duration: 1.35,
            ease: 'power1.inOut',
          },
          'zoomStart+=0.1'
        );
        exitTl.to(
          outlineGroup,
          {
            opacity: 0.85,
            duration: 1.15,
            ease: 'power1.inOut',
          },
          'zoomStart+=0.15'
        );
        exitTl.to(
          maskGroup,
          {
            opacity: 0.35,
            duration: 1.35,
            ease: 'power1.inOut',
          },
          'zoomStart+=0.1'
        );

        // 3. Around ~80% zoom: slowly open full transparency & unblur the website
        exitTl.to(
          letterBox,
          {
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          'zoomStart+=1.45'
        );
        exitTl.to(
          maskGroup,
          {
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          'zoomStart+=1.45'
        );
        exitTl.to(
          cutoutSvg,
          {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          'zoomStart+=1.55'
        );
        if (loader) {
          exitTl.to(
            loader,
            {
              backdropFilter: 'blur(0px)',
              WebkitBackdropFilter: 'blur(0px)',
              duration: 0.9,
              ease: 'power2.out',
            },
            'zoomStart+=1.35'
          );
        }

        exitTl.call(triggerEarlyReveal, [], 'zoomStart+=1.35');
      } else if (loader) {
        exitTl.to(loader, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        });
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

    const handleWindowLoad = () => {
      isWindowLoaded = true;
      checkExit();
    };

    if (!isWindowLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    logoTl.call(
      () => {
        isLogoDone = true;
        checkExit();
      },
      [],
      1.15
    );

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
      className="loader fixed inset-0 z-[99999] w-full h-[100dvh] flex items-center justify-center overflow-hidden pointer-events-auto select-none"
      style={{ touchAction: 'none', willChange: 'opacity' }}
    >
      {/* Solid cream backdrop until cutout SVG takes over */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#F0E3DA] pointer-events-none z-0"
      />

      {/* Fullscreen SVG cutout mask + outline layer for movie-style zoom-through-R */}
      <svg
        ref={cutoutSvgRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
        style={{ visibility: 'hidden' }}
        preserveAspectRatio="none"
      >
        <defs>
          <mask id="amber-r-zoom-mask">
            <rect width="100%" height="100%" fill="#FFFFFF" />
            <g ref={maskGroupRef} />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="#F0E3DA"
          mask="url(#amber-r-zoom-mask)"
        />
        <g ref={outlineGroupRef} />
      </svg>

      {/* Centered Kinetic Brand Reveal */}
      <div className="loader-inner relative z-[2] flex flex-col items-center justify-center w-full max-w-[1200px] px-6 pointer-events-none">
        <div className="relative w-full max-w-[920px] flex flex-col items-center justify-center min-h-[240px]">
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
      </div>
    </div>
  );
}
