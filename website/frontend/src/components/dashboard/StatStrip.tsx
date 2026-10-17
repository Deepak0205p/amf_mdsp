'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Metric {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  tone?: 'emerald' | 'amber' | 'red' | 'blue' | 'violet' | 'zinc';
}

const TONE_TEXT: Record<NonNullable<Metric['tone']>, string> = {
  emerald: 'text-emerald-300',
  amber: 'text-amber-300',
  red: 'text-red-300',
  blue: 'text-blue-300',
  violet: 'text-violet-300',
  zinc: 'text-white',
};

const TONE_RING: Record<NonNullable<Metric['tone']>, string> = {
  emerald: 'bg-emerald-950/60 border-emerald-800/60 text-emerald-300',
  amber: 'bg-amber-950/60 border-amber-800/60 text-amber-300',
  red: 'bg-red-950/60 border-red-800/60 text-red-300',
  blue: 'bg-blue-950/60 border-blue-800/60 text-blue-300',
  violet: 'bg-violet-950/60 border-violet-800/60 text-violet-300',
  zinc: 'bg-[#08090b] border-[#24262d] text-white',
};

export function StatStrip({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const tone = metric.tone || 'zinc';
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="spotlight-card bg-[#141519] border border-[#24262d] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a] leading-tight">
                {metric.label}
              </p>
              <span
                className={cn(
                  'w-7 h-7 rounded-md border flex items-center justify-center shrink-0',
                  TONE_RING[tone]
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <p className={cn('text-2xl sm:text-[27px] font-semibold tabular-nums tracking-tight', TONE_TEXT[tone])}>
                {metric.value}
              </p>
              {metric.sub && <p className="text-[11px] text-[#71717a] mt-0.5 leading-snug">{metric.sub}</p>}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
