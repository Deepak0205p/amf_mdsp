'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Headphones, MessageSquareText } from 'lucide-react';
import { Panel, SectionHeading } from '@/components/dashboard/ui';

export function DesktopSupportPanel() {
  return (
    <Panel>
      <SectionHeading
        icon={<Headphones className="w-4 h-4" />}
        title="Direct Studio Access"
        subtitle="Talk to your delivery lead"
      />

      <p className="mt-4 text-[13px] leading-relaxed text-[#333333]/80">
        Need a scope change, a priority swap, or a technical walkthrough? Reach the Amber Flow delivery desk directly — no ticket queues.
      </p>

      <div className="mt-4 space-y-2.5">
        <Link
          href="/contact"
          className="two26-btn-orange w-full justify-center !py-2.5 text-xs flex items-center gap-2"
        >
          <MessageSquareText className="w-3.5 h-3.5" />
          <span>Message Delivery Lead</span>
        </Link>
        <Link
          href="/start-project"
          className="w-full py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] hover:border-[#FF5400] hover:text-[#C83E00] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
        >
          <span>Request Scope Change</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Panel>
  );
}
