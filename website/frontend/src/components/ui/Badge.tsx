import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'glow';
}

export function Badge({ children, variant = 'primary', className, ...props }: BadgeProps) {
  const variantStyles = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary text-secondary-foreground border-border',
    outline: 'bg-transparent text-foreground border-border',
    accent: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20 dark:text-cyan-400',
    glow: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 glow-purple',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full border transition-colors',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
