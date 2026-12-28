'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopTechStackMarquee } from '@/desktop/home/TechStackMarquee';
import { MobileTechStackMarquee } from '@/mobile/home/TechStackMarquee';

export function TechStackMarquee() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTechStackMarquee /> : <DesktopTechStackMarquee />;
}
