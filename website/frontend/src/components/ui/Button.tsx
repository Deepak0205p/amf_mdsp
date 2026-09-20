'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline' | 'glow' | 'neubrutalism';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className,
  onClick,
  ...props
}: ButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-300 rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fafafa] disabled:opacity-40 disabled:pointer-events-none select-none overflow-hidden';

  const sizeStyles = {
    sm: 'text-[11px] px-4 py-2 gap-1.5',
    md: 'text-[12px] px-6 py-3 gap-2',
    lg: 'text-[13px] px-8 py-4 gap-2.5 font-medium tracking-widest',
  };

  const variantStyles = {
    primary:
      'bg-[#fafafa] text-[#09090b] hover:scale-[1.02] active:scale-[0.97] group',
    secondary:
      'bg-[#18181b] text-[#fafafa] border border-[#27272a] hover:border-[#a1a1aa] transition-colors',
    tertiary:
      'bg-transparent text-[#fafafa] underline underline-offset-4 hover:text-[#a1a1aa] px-0 py-0',
    ghost:
      'bg-transparent text-[#fafafa] hover:bg-[#18181b]',
    outline:
      'bg-transparent text-[#fafafa] border border-[#27272a] hover:border-[#fafafa]',
    glow:
      'bg-[#fafafa] text-[#09090b] hover:scale-[1.02] active:scale-[0.97]',
    neubrutalism:
      'bg-[#fafafa] text-[#09090b] border border-[#27272a] hover:scale-[1.02] active:scale-[0.97]',
  };

  const classes = cn(baseStyles, sizeStyles[size], variantStyles[variant], className);

  // Content with wipe overlay for primary button
  const content = (
    <>
      {variant === 'primary' && (
        <span
          className="absolute inset-0 bg-[#e4e4e7] translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] pointer-events-none"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      {...props}
    >
      {content}
    </button>
  );
}
