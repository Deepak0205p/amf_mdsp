'use client';

import React from 'react';
import Link from 'next/link';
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
import { Panel, SectionHeading } from './ui';
import { cn } from '@/lib/utils';

export interface ActivityItem {
  id: string;
  title: string;
  detail?: string;
  kind: ActivityKind;
  actor?: string;
  at: string;
  projectTitle?: string;
  projectId?: string;
}

const KIND_META: Record<ActivityKind, { icon: typeof Rocket; classes: string }> = {
  deploy: { icon: Rocket, classes: 'bg-emerald-950/60 border-emerald-800/60 text-emerald-300' },
  design: { icon: Palette, classes: 'bg-violet-950/60 border-violet-800/60 text-violet-300' },
  meeting: { icon: CalendarCheck, classes: 'bg-blue-950/60 border-blue-800/60 text-blue-300' },
  milestone: { icon: GitCommitHorizontal, classes: 'bg-cyan-950/60 border-cyan-800/60 text-cyan-300' },
  payment: { icon: Wallet, classes: 'bg-amber-950/60 border-amber-800/60 text-amber-300' },
  contract: { icon: PenLine, classes: 'bg-emerald-950/60 border-emerald-800/60 text-emerald-300' },
  message: { icon: MessageSquare, classes: 'bg-white/5 border-white/10 text-[#a1a1aa]' },
};

export function ActivityFeed({ events, emptyHint }: { events: ActivityItem[]; emptyHint?: string }) {
  return (
    <Panel>
      <SectionHeading
        icon={<ActivityIcon className="w-4 h-4" />}
        title="Live work log"
        subtitle="Everything we shipped, shipped-to and agreed on"
        action={
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            updating
          </span>
        }
      />

      <ol className="mt-4 relative">
        <span className="absolute left-[15px] top-2 bottom-2 w-px bg-[#24262d]" aria-hidden />
        {events.length === 0 && (
          <p className="text-[12px] text-[#52525b] font-mono uppercase tracking-wider py-3 pl-10">
            {emptyHint || 'No activity yet.'}
          </p>
        )}
        {events.map((event) => {
          const meta = KIND_META[event.kind] || KIND_META.message;
          const Icon = meta.icon;
          return (
            <li key={event.id} className="relative flex items-start gap-3 pb-4 last:pb-0">
              <span
                className={cn(
                  'relative z-10 w-8 h-8 rounded-full border flex items-center justify-center shrink-0',
                  meta.classes
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="text-[13px] text-white leading-snug">{event.title}</p>
                {event.detail && <p className="text-[12px] text-[#71717a] mt-0.5 leading-relaxed">{event.detail}</p>}
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] mt-1">
                  {timeAgo(event.at)}
                  {event.actor ? ` · ${event.actor}` : ''}
                  {event.projectTitle ? ` · ${event.projectTitle}` : ''}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
