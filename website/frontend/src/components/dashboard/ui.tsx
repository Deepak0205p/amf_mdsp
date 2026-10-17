'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export function Panel({
  children,
  className,
  padded = true,
}: {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={cn(
        'spotlight-card specular-border-t bg-[#141519] border border-[#24262d] rounded-xl',
        padded && 'p-5 sm:p-6',
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  icon,
  title,
  subtitle,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-[#24262d] pb-4">
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <div className="w-9 h-9 rounded-lg bg-[#08090b] border border-[#24262d] flex items-center justify-center text-white shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-[13px] font-bold text-white uppercase tracking-wider">{title}</h3>
          {subtitle && <p className="text-[11px] font-mono text-[#71717a]">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export type Tone = 'emerald' | 'amber' | 'red' | 'blue' | 'zinc' | 'violet';

const TONE_STYLES: Record<Tone, string> = {
  emerald: 'bg-emerald-950/60 border-emerald-800/60 text-emerald-300',
  amber: 'bg-amber-950/60 border-amber-800/60 text-amber-300',
  red: 'bg-red-950/60 border-red-800/60 text-red-300',
  blue: 'bg-blue-950/60 border-blue-800/60 text-blue-300',
  violet: 'bg-violet-950/60 border-violet-800/60 text-violet-300',
  zinc: 'bg-white/5 border-white/10 text-[#a1a1aa]',
};

export function Pill({
  tone = 'zinc',
  children,
  className,
  pulse,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap',
        TONE_STYLES[tone],
        className
      )}
    >
      {pulse && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  tone = 'emerald',
  className,
}: {
  value: number;
  tone?: Tone;
  className?: string;
}) {
  const barColor = {
    emerald: 'bg-emerald-400',
    amber: 'bg-amber-400',
    red: 'bg-red-400',
    blue: 'bg-blue-400',
    violet: 'bg-violet-400',
    zinc: 'bg-white/70',
  }[tone];

  return (
    <div className={cn('h-1.5 w-full rounded-full bg-[#08090b] border border-[#24262d] overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', barColor)}
        style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
      <span className="text-[#71717a] uppercase tracking-wider">{label}</span>
      <span className="text-white text-right">{value}</span>
    </div>
  );
}
