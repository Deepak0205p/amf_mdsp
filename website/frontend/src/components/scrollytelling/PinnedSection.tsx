'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PinnedSectionProps {
  children: React.ReactNode;
  pinDuration?: string | number; // e.g. "+=100%" or 1000
  className?: string;
  onScrubProgress?: (progress: number) => void;
}

export function PinnedSection({
  children,
  pinDuration = '+=100%',
  className = '',
  onScrubProgress,
}: PinnedSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const pinElement = pinRef.current;

    if (!container || !pinElement) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        pin: pinElement,
        start: 'top top',
        end: pinDuration.toString(),
        scrub: 1,
        onUpdate: (self) => {
          if (onScrubProgress) {
            onScrubProgress(self.progress);
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, [pinDuration, onScrubProgress]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div ref={pinRef} className="w-full h-screen sticky top-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
