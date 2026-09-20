'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface CharRevealProps {
  text: string;
  className?: string;
  accentText?: string;
  accentClassName?: string;
  delay?: number;
  stagger?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'p';
}

function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.03,
  inView,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView: boolean;
}) {
  const words = text.split(' ');

  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wordIdx) => (
        <motion.span
          key={wordIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{
            duration: 0.35,
            delay: delay + wordIdx * stagger * 4,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="inline-block whitespace-nowrap"
        >
          {word}
          {wordIdx < words.length - 1 && '\u00A0'}
        </motion.span>
      ))}
    </span>
  );
}

export function CharReveal({
  text,
  className,
  accentText,
  accentClassName,
  delay = 0,
  stagger = 0.03,
  tag: Tag = 'h2',
}: CharRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '0px 0px -60px 0px' });

  const accentDelay = accentText ? delay + text.length * stagger + 0.04 : 0;

  return (
    // @ts-ignore
    <Tag ref={ref} className={className}>
      <AnimatedText text={text} delay={delay} stagger={stagger} inView={inView} />
      {accentText && (
        <>
          {' '}
          <AnimatedText
            text={accentText}
            className={accentClassName}
            delay={accentDelay}
            stagger={stagger}
            inView={inView}
          />
        </>
      )}
    </Tag>
  );
}
