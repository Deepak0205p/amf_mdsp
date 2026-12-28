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
        'bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl shadow-sm',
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
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-[#171717]/[0.12] pb-4">
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <div className="w-9 h-9 rounded-2xl bg-[#F0E3DA] border border-[#171717]/[0.12] flex items-center justify-center text-[#C83E00] shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#333333] uppercase tracking-wider">{title}</h3>
          {subtitle && <p className="text-xs font-mono text-[#333333]/65">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export type Tone = 'emerald' | 'amber' | 'red' | 'blue' | 'zinc' | 'violet';

const TONE_STYLES: Record<Tone, string> = {
  emerald: 'bg-[#E6F4EC] border-[#1A7F4B]/30 text-[#1A7F4B]',
  amber: 'bg-[#FEF3E2] border-[#C96A00]/30 text-[#C96A00]',
  red: 'bg-[#FDECEB] border-[#C92A2A]/30 text-[#C92A2A]',
  blue: 'bg-[#E7F1FB] border-[#1D63B8]/30 text-[#1D63B8]',
  violet: 'bg-[#F0E3DA] border-[#FF5400]/30 text-[#C83E00]',
  zinc: 'bg-[#F8EEE8] border-[#333333]/18 text-[#333333]/80',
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
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider whitespace-nowrap',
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
    emerald: 'bg-[#1A7F4B]',
    amber: 'bg-[#C96A00]',
    red: 'bg-[#C92A2A]',
    blue: 'bg-[#1D63B8]',
    violet: 'bg-[#FF5400]',
    zinc: 'bg-[#333333]',
  }[tone];

  return (
    <div className={cn('h-2 w-full rounded-full bg-[#F8EEE8] border border-[#171717]/[0.12] overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', barColor)}
        style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 font-mono text-xs">
      <span className="text-[#333333]/65 uppercase tracking-wider">{label}</span>
      <span className="text-[#333333] font-semibold text-right">{value}</span>
    </div>
  );
}
