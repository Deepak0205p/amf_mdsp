'use client';

import React, { useState } from 'react';
import { ProcessHero } from '@/components/process/ProcessHero';
import { StepExplorer } from '@/components/process/StepExplorer';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

/**
 * /process/detail — phase-by-phase breakdown.
 * Content, state and behaviour are unchanged; only layout, typography,
 * colour and motion follow the reference system.
 */
export default function ProcessDetailPage() {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  return (
    <div className="bg-studio-cream text-studio-charcoal min-h-screen">
      <div className="pt-32 sm:pt-40">
        {/* Hero — tiny eyebrow + huge uppercase display title */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <ProcessHero
            eyebrow="The Blueprint"
            meta="Interactive • Step by step"
            line1="Interactive Process"
            line2="Blueprint"
            intro="From starting with total clarity to partners for the long run — open any phase for its deep-dive notes, tools, key activities and guaranteed documents."
          />
        </section>

        {/* Phase selector + phase detail panel */}
        <StepExplorer activeIndex={selectedStepIndex} onChange={setSelectedStepIndex} />

        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}
