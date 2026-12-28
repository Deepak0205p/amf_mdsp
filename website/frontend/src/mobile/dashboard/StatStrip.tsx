'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { Metric } from '@/desktop/dashboard/StatStrip';
import { cn } from '@/lib/utils';

const TONE_TEXT: Record<NonNullable<Metric['tone']>, string> = {
  emerald: 'text-[#1A7F4B]',
  amber: 'text-[#C96A00]',
  red: 'text-[#C92A2A]',
  blue: 'text-[#1D63B8]',
  violet: 'text-[#C83E00]',
  zinc: 'text-[#333333]',
};

const TONE_RING: Record<NonNullable<Metric['tone']>, string> = {
  emerald: 'bg-[#E6F4EC] border-[#1A7F4B]/30 text-[#1A7F4B]',
  amber: 'bg-[#FEF3E2] border-[#C96A00]/30 text-[#C96A00]',
  red: 'bg-[#FDECEB] border-[#C92A2A]/30 text-[#C92A2A]',
  blue: 'bg-[#E7F1FB] border-[#1D63B8]/30 text-[#1D63B8]',
  violet: 'bg-[#F0E3DA] border-[#FF5400]/30 text-[#C83E00]',
  zinc: 'bg-[#F8EEE8] border-[#171717]/[0.12] text-[#333333]',
};

export function MobileStatStrip({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const tone = metric.tone || 'zinc';
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.04 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="snap-start shrink-0 w-[148px] bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#333333]/65 leading-tight line-clamp-2">
                {metric.label}
              </p>
              <span
                className={cn(
                  'w-7 h-7 rounded-lg border flex items-center justify-center shrink-0',
                  TONE_RING[tone]
                )}
              >
                <Icon className="w-3 h-3" />
              </span>
            </div>
            <div>
              <p className={cn('text-xl font-extrabold tabular-nums tracking-tight leading-none', TONE_TEXT[tone])}>
                {metric.value}
              </p>
              {metric.sub && (
                <p className="text-xs text-[#5C524B] mt-1 leading-tight line-clamp-1">{metric.sub}</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
