'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.innerWidth < 1024 ||
      !window.matchMedia('(pointer: fine)').matches
    )
      return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const dot = dotRef.current;
    const follower = followerRef.current;
    if (!dot || !follower) return;

    // Direct QuickSetters for instantaneous 1:1 hardware mouse sync
    const setDotX = gsap.quickSetter(dot, 'x', 'px');
    const setDotY = gsap.quickSetter(dot, 'y', 'px');

    // QuickTo for high-performance, responsive trailing ring
    const setFollowerX = gsap.quickTo(follower, 'x', { duration: 0.18, ease: 'power2.out' });
    const setFollowerY = gsap.quickTo(follower, 'y', { duration: 0.18, ease: 'power2.out' });

    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        setIsVisible(true);
        // Position instantly on first move without animating from 0,0
        gsap.set([dot, follower], { x: e.clientX, y: e.clientY });
      }
      setDotX(e.clientX);
      setDotY(e.clientY);
      setFollowerX(e.clientX);
      setFollowerY(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select');
      const textEl = target.closest('[data-cursor-text]') as HTMLElement;

      if (textEl) {
        setIsHovered(true);
        setHoverText(textEl.getAttribute('data-cursor-text') || '');
      } else if (interactiveEl) {
        setIsHovered(true);
        setHoverText('');
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      hasMoved = false;
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[99999] overflow-hidden transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* 1. Real-time Point Dot (1:1 with real mouse pointer with zero lag) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FF5400] will-change-transform"
      />

      {/* 2. Responsive Follower Ring / Interactive Pill */}
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center font-mono text-[9px] uppercase tracking-wider font-bold transition-[width,height,background-color,border-color] duration-200 will-change-transform ${
          isHovered
            ? hoverText
              ? 'w-16 h-16 bg-[#FF5400] text-white shadow-xl'
              : 'w-11 h-11 bg-[#FF5400]/15 border border-[#FF5400]/50 scale-110'
            : 'w-8 h-8 border border-[#FF5400]/30'
        }`}
      >
        {hoverText && <span className="truncate px-1">{hoverText}</span>}
      </div>
    </div>
  );
}
