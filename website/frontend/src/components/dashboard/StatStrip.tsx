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
  emerald: 'text-[#1A7F4B]',
  amber: 'text-[#C96A00]',
  red: 'text-[#C92A2A]',
  blue: 'text-[#1D63B8]',
  violet: 'text-[#FF5400]',
  zinc: 'text-[#333333]',
};

const TONE_RING: Record<NonNullable<Metric['tone']>, string> = {
  emerald: 'bg-[#E6F4EC] border-[#1A7F4B]/30 text-[#1A7F4B]',
  amber: 'bg-[#FEF3E2] border-[#C96A00]/30 text-[#C96A00]',
  red: 'bg-[#FDECEB] border-[#C92A2A]/30 text-[#C92A2A]',
  blue: 'bg-[#E7F1FB] border-[#1D63B8]/30 text-[#1D63B8]',
  violet: 'bg-[#F9E2E1] border-[#FF5400]/30 text-[#FF5400]',
  zinc: 'bg-[#F8EEE8] border-[#333333]/15 text-[#333333]',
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
            transition={{ duration: 0.35, delay: 0.04 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#333333]/65 leading-tight">
                {metric.label}
              </p>
              <span
                className={cn(
                  'w-8 h-8 rounded-xl border flex items-center justify-center shrink-0',
                  TONE_RING[tone]
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <p className={cn('text-2xl sm:text-[28px] font-extrabold tabular-nums tracking-tight', TONE_TEXT[tone])}>
                {metric.value}
              </p>
              {metric.sub && <p className="text-[11px] text-[#333333]/65 mt-0.5 leading-snug">{metric.sub}</p>}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
