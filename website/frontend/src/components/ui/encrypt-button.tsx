'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EncryptButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  text?: string;
  href?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const CHARS = '!@#$%^&*():{};|,.<>/?~_=+1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function EncryptButton({
  children,
  text,
  href,
  className,
  variant = 'primary',
  size = 'md',
  onClick,
  ...props
}: EncryptButtonProps) {
  const targetText = text || (typeof children === 'string' ? children : 'ENTER');
  const [displayText, setDisplayText] = useState(targetText);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const sizeClasses = {
    sm: 'px-4 py-2 text-[11px] gap-1.5',
    md: 'px-6 py-3 text-xs gap-2',
    lg: 'px-8 py-3.5 text-xs tracking-[0.16em] gap-2.5',
  };

  const variantClasses = {
    primary:
      'bg-white text-black font-semibold hover:bg-neutral-100 shadow-[0_0_20px_rgba(255,255,255,0.15)]',
    secondary:
      'bg-[#141519] text-white border border-[#24262d] hover:border-white/40 shadow-sm',
    outline:
      'bg-transparent text-white border border-[#24262d] hover:border-white hover:bg-white/5',
  };

  const scramble = () => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText((prev) =>
        targetText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return targetText[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      if (iteration >= targetText.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(targetText);
      }

      iteration += 1 / 2;
    }, 28);
  };

  const stopScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayText(targetText);
  };

  const baseStyles =
    'relative inline-flex items-center justify-center font-mono uppercase rounded-lg overflow-hidden transition-all duration-300 active:scale-[0.98] select-none cursor-pointer group';

  const content = (
    <>
      {/* Light sweep band across button */}
      <span
        className="pointer-events-none absolute -inset-full animate-origin-shimmer bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.45)_30%,transparent_40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ backgroundSize: '200% 100%' }}
        aria-hidden="true"
      />

      <span className="relative z-10 flex items-center gap-2">
        <span>{displayText}</span>
        {typeof children !== 'string' && children}
      </span>
    </>
  );

  const classes = cn(
    baseStyles,
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onMouseEnter={scramble}
        onMouseLeave={stopScramble}
        onClick={onClick as any}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      onMouseEnter={scramble}
      onMouseLeave={stopScramble}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}
