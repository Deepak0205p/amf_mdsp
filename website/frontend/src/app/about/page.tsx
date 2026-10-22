'use client';

import React from 'react';
import { AboutHero } from '@/components/about/AboutHero';
import { AboutStatement } from '@/components/about/AboutStatement';
import { AboutApproach } from '@/components/about/AboutApproach';
import { AboutTeam } from '@/components/about/AboutTeam';
import { AboutGallery } from '@/components/about/AboutGallery';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-studio-cream text-studio-charcoal">
      <div>
        <AboutHero />
        <AboutStatement />
        <AboutApproach />
        <AboutTeam />
        <AboutGallery />
        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}
