'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MagneticHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  href?: string;
  className?: string;
  strength?: number;
}

export function MagneticHoverButton({
  children,
  href,
  className,
  strength = 0.35,
  onClick,
  ...props
}: MagneticHoverButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * strength);
    y.set(middleY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: smoothX, y: smoothY }}
      className={cn(
        'relative inline-flex items-center justify-center font-mono uppercase rounded-lg px-6 py-3 text-xs tracking-wider transition-colors duration-300 border border-[#24262d] bg-[#141519] text-white hover:border-white/40 cursor-pointer select-none group overflow-hidden',
        className
      )}
    >
      <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors duration-300">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick as any} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} {...props} className="inline-block focus:outline-none">
      {content}
    </button>
  );
}
