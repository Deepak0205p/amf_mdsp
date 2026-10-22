'use client';

import React from 'react';
import { ProcessHero } from '@/components/process/ProcessHero';
import { ProcessMarquee } from '@/components/process/ProcessMarquee';
import { WindingTimeline } from '@/components/process/WindingTimeline';
import { ProcessSupport } from '@/components/process/ProcessSupport';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

/**
 * /process — summary page.
 * Layout/motion rebuilt against the reference "Our Services" section:
 * eyebrow + huge display hero, full-bleed marquee, giant step entries
 * snaking along a scroll-drawn orange path, then rule rows / rounded cards.
 * Every line of content comes from the client's data and previous copy.
 */
export default function ProcessSummaryPage() {
  return (
    <div className="bg-studio-cream text-studio-charcoal min-h-screen">
      <div className="pt-32 sm:pt-40">
        {/* Hero — tiny eyebrow + huge uppercase display headline + intro */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <ProcessHero
            eyebrow="The Framework"
            meta="Transparent • Dependable • Fast"
            line1="From Discovery"
            line2="To Launch"
            intro="Five phases from discovery to launch and beyond — clear scope, defined deliverables and a timeline for every step, before we write a single line of code."
          />
        </section>

        {/* Full-bleed marquee band */}
        <ProcessMarquee />

        {/* The winding-path timeline */}
        <WindingTimeline />

        {/* Supporting blocks — rule rows, rounded cards, big statement */}
        <ProcessSupport />

        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}
