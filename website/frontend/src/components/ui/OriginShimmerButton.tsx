'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface OriginShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  href?: string;
  className?: string;
  shimmerColor?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function OriginShimmerButton({
  children,
  href,
  className,
  variant = 'primary',
  size = 'md',
  onClick,
  ...props
}: OriginShimmerButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-xs',
    lg: 'px-8 py-3.5 text-xs tracking-[0.16em]',
  };

  const variantClasses = {
    primary:
      'bg-white text-black font-semibold hover:bg-neutral-100 shadow-[0_0_20px_rgba(255,255,255,0.12)]',
    secondary:
      'bg-[#141519] text-white border border-[#24262d] hover:border-white/40 shadow-sm',
    outline:
      'bg-transparent text-white border border-[#24262d] hover:border-white hover:bg-white/5',
  };

  const baseStyles =
    'relative inline-flex items-center justify-center font-mono uppercase rounded-lg overflow-hidden transition-all duration-300 active:scale-[0.98] select-none cursor-pointer';

  const content = (
    <>
      {/* Animated Light Shimmer Beam */}
      <span
        className="pointer-events-none absolute -inset-full animate-origin-shimmer bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.45)_30%,transparent_40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          backgroundSize: '200% 100%',
        }}
        aria-hidden="true"
      />

      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  const classes = cn(
    baseStyles,
    sizeClasses[size],
    variantClasses[variant],
    'group',
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick as any}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}
