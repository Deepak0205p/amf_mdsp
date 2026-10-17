'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

interface OriginTextScrambleProps {
  text: string;
  className?: string;
  scrambleOnHover?: boolean;
  characters?: string;
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

export function OriginTextScramble({
  text,
  className,
  scrambleOnHover = true,
  characters = DEFAULT_CHARS,
}: OriginTextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const animatingRef = useRef(false);

  const scramble = () => {
    if (animatingRef.current) return;
    animatingRef.current = true;

    let iteration = 0;
    const maxIterations = text.length * 2.5;

    const interval = setInterval(() => {
      setDisplayText((_) =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration / 2.5) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        animatingRef.current = false;
      }

      iteration += 1;
    }, 28);
  };

  useEffect(() => {
    if (isInView) {
      scramble();
    }
  }, [isInView]);

  return (
    <motion.span
      ref={ref}
      onMouseEnter={() => {
        if (scrambleOnHover) scramble();
      }}
      className={cn('inline-block cursor-default font-mono', className)}
    >
      {displayText}
    </motion.span>
  );
}
