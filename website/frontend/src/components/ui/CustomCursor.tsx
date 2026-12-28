'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.innerWidth < 1024 ||
      !window.matchMedia('(pointer: fine)').matches
    )
      return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Instant 1:1 hardware mouse tracking without lag
    const setX = gsap.quickSetter(cursor, 'x', 'px');
    const setY = gsap.quickSetter(cursor, 'y', 'px');

    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        setIsVisible(true);
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
      }
      setX(e.clientX);
      setY(e.clientY);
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
      ref={cursorRef}
      style={{
        transform: 'translate(-50%, -50%)',
      }}
      className={`fixed top-0 left-0 pointer-events-none z-[99998] rounded-full transition-[width,height,background-color,border-color,opacity,box-shadow] duration-150 flex items-center justify-center font-mono text-xs uppercase tracking-wider font-bold will-change-transform ${
        !isVisible ? 'opacity-0' : 'opacity-100'
      } ${
        isHovered
          ? hoverText
            ? 'w-16 h-16 bg-[#FF5400] text-[#171717] shadow-lg'
            : 'w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/40'
          : 'w-3 h-3 bg-[#FF5400]'
      }`}
    >
      {hoverText && <span>{hoverText}</span>}
    </div>
  );
}
