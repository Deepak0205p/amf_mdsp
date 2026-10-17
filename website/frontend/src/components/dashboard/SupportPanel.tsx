'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Headphones, MessageSquareText } from 'lucide-react';
import { Panel, SectionHeading } from './ui';

export function SupportPanel() {
  return (
    <Panel>
      <SectionHeading
        icon={<Headphones className="w-4 h-4" />}
        title="Direct access"
        subtitle="Talk to your delivery lead"
      />

      <p className="mt-4 text-[13px] leading-relaxed text-[#a1a1aa]">
        Need a scope change, a priority swap or a technical walkthrough? Reach the delivery team directly — no
        ticket queues.
      </p>

      <p className="mt-3 text-[13px] leading-relaxed text-[#a1a1aa]">
        Send a message from the contact page or reply to any project email — we answer as soon as we are back
        at the desk.
      </p>

      <div className="mt-4 space-y-2.5">
        <Link
          href="/contact"
          className="w-full py-2.5 px-4 rounded-lg bg-white text-black font-semibold text-[11px] uppercase tracking-[0.14em] hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
        >
          <MessageSquareText className="w-3.5 h-3.5" />
          Message delivery lead
        </Link>
        <Link
          href="/start-project"
          className="w-full py-2.5 px-4 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2"
        >
          Request scope change
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Panel>
  );
}
