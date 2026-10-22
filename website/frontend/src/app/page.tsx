import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { StatementSection } from '@/components/home/StatementSection';
import { ShowcaseSlider } from '@/components/home/ShowcaseSlider';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      {/* 1. Primary Hero Section with Entrance Animations, Pills & Curved Marquee */}
      <HeroSection />

      {/* 2. Pinned Scrubbed About Statement with Character Flare & Pop-in Pills */}
      <StatementSection />

      {/* 3. Infinite Showcase Marquee Slider */}
      <ShowcaseSlider />

      {/* 4. Projects Section with Two26 Center Clip-Mask Expansion on Scroll */}
      <ProjectsSection />

      {/* 5. Services Section */}
      <ServicesPreview />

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
