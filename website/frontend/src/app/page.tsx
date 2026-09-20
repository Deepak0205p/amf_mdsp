import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { StatementSection } from '@/components/home/StatementSection';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { FeaturedWork } from '@/components/home/FeaturedWork';
import { CinematicVideo } from '@/components/home/CinematicVideo';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { StatsSection } from '@/components/home/StatsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FinalCTA } from '@/components/home/FinalCTA';

export default function HomePage() {
  return (
    <main className="relative bg-background">
      <HeroSection />
      <TrustStrip />
      <StatementSection />
      <ServicesPreview />
      <FeaturedWork />
      <CinematicVideo />
      <ProcessTimeline />
      <WhyUsSection />
      <StatsSection />
      <TestimonialsSection />
      <FinalCTA />
    </main>
  );
}
