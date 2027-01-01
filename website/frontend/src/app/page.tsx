import React from 'react';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { CursorFollower } from '@/components/ui/CursorFollower';
import { ScrollVelocityEffects } from '@/components/ui/ScrollVelocityEffects';
import { HeroSection } from '@/components/home/HeroSection';
import { StatementSection } from '@/components/home/StatementSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { CapabilitiesShowcase } from '@/components/home/CapabilitiesShowcase';
import { WhyTrustUs } from '@/components/home/WhyTrustUs';
import { ProvenTrackRecord } from '@/components/home/ProvenTrackRecord';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <CursorFollower />
      <ScrollVelocityEffects />

      {/* 1. Primary Hero Section with Entrance Animations, Pills & Curved Marquee */}
      <HeroSection />

      {/* 2. Pinned Scrubbed About Statement with Character Flare & Pop-in Pills */}
      <StatementSection />

      {/* 4. Projects Section with Two26 Center Clip-Mask Expansion on Scroll */}
      <ProjectsSection />

      {/* 5. Interactive Core Capabilities Showcase */}
      <CapabilitiesShowcase />

      {/* 5b. Why Clients Trust Us (from original amberflow.space) */}
      <WhyTrustUs />

      {/* 5c. Proven Track Record (from original amberflow.space) */}
      <ProvenTrackRecord />

      {/* 6. Testimonials Tilted Deck Interactive Stack */}
      <TestimonialsSection />

      {/* 7. Process Timeline */}
      <ProcessTimeline />

      {/* 8. Things You Might Ask Interactive Accordion */}
      <FaqSection />

      {/* 9. Final CTA Banner */}
      <FinalCTA />

      {/* 10. Studio Footer */}
      <Footer />
    </>
  );
}
