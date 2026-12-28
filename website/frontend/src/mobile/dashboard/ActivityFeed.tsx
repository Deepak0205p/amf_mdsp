'use client';

import React from 'react';
import {
  Activity as ActivityIcon,
  CalendarCheck,
  GitCommitHorizontal,
  MessageSquare,
  Palette,
  Rocket,
  Wallet,
  PenLine,
} from 'lucide-react';
import type { ActivityKind } from '@amberflow/core/projects/types';
import { timeAgo } from '@amberflow/core/projects/types';
import type { ActivityItem } from '@/desktop/dashboard/ActivityFeed';
import { Panel, SectionHeading } from '@/components/dashboard/ui';
import { cn } from '@/lib/utils';

const KIND_META: Record<ActivityKind, { icon: typeof Rocket; classes: string }> = {
  deploy: { icon: Rocket, classes: 'bg-[#E6F4EC] border-[#1A7F4B]/30 text-[#1A7F4B]' },
  design: { icon: Palette, classes: 'bg-[#F0E3DA] border-[#FF5400]/30 text-[#C83E00]' },
  meeting: { icon: CalendarCheck, classes: 'bg-[#E7F1FB] border-[#1D63B8]/30 text-[#1D63B8]' },
  milestone: { icon: GitCommitHorizontal, classes: 'bg-[#E7F1FB] border-[#1D63B8]/30 text-[#1D63B8]' },
  payment: { icon: Wallet, classes: 'bg-[#FEF3E2] border-[#C96A00]/30 text-[#C96A00]' },
  contract: { icon: PenLine, classes: 'bg-[#E6F4EC] border-[#1A7F4B]/30 text-[#1A7F4B]' },
  message: { icon: MessageSquare, classes: 'bg-[#F8EEE8] border-[#171717]/[0.12] text-[#333333]/80' },
};

export function MobileActivityFeed({ events, emptyHint }: { events: ActivityItem[]; emptyHint?: string }) {
  return (
    <Panel className="p-4 rounded-2xl">
      <SectionHeading
        icon={<ActivityIcon className="w-4 h-4" />}
        title="Live Work Log"
        subtitle="Recent studio updates"
        action={
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#1A7F4B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F4B] animate-pulse" />
            live
          </span>
        }
      />

      <ol className="mt-3.5 relative">
        <span className="absolute left-[13px] top-2 bottom-2 w-px bg-[#333333]/15" aria-hidden />
        {events.length === 0 && (
          <p className="text-xs text-[#5C524B] font-mono uppercase tracking-wider py-3 pl-9">
            {emptyHint || 'No activity yet.'}
          </p>
        )}
        {events.map((event) => {
          const meta = KIND_META[event.kind] || KIND_META.message;
          const Icon = meta.icon;
          return (
            <li key={event.id} className="relative flex items-start gap-2.5 pb-3.5 last:pb-0">
              <span
                className={cn(
                  'relative z-10 w-7 h-7 rounded-full border flex items-center justify-center shrink-0',
                  meta.classes
                )}
              >
                <Icon className="w-3 h-3" />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-[12px] font-semibold text-[#333333] leading-snug">{event.title}</p>
                {event.detail && (
                  <p className="text-xs text-[#333333]/75 mt-0.5 leading-relaxed line-clamp-2">{event.detail}</p>
                )}
                <p className="font-mono text-xs uppercase tracking-wider text-[#333333]/55 mt-1">
                  {timeAgo(event.at)}
                  {event.actor ? ` · ${event.actor}` : ''}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
